import pandas as pd
import json
import re

# File paths
excel_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\DX_syllabus_V5_table.xlsx'
json_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\questions.json'

def clean_field(val):
    # Remove "A1_" prefix etc
    # Regex: Start with A-Z0-9 + underscore or space?
    # e.g. "A1_社会イノベーション" -> "社会イノベーション"
    if not isinstance(val, str): return str(val)
    return re.sub(r'^[A-Z0-9]+_', '', val)

def load_syllabus():
    try:
        df = pd.read_excel(excel_path)
        
        # Build keyword map: keyword_str -> {category, field}
        # "知識項目" contains comma/sep separated values
        keyword_map = {}
        
        for _, row in df.iterrows():
            category = row['区分']
            field_raw = row['中分類']
            field = clean_field(field_raw)
            items_str = row['知識項目']
            
            if pd.isna(items_str): continue
            
            # Split by "、" (Japanese comma) only as requested? Or both. User said "、" is separator.
            # Let's keep supporting "," just in case, but prioritize "、".
            items = re.split(r'[、]', str(items_str))
            
            for item in items:
                item = item.strip()
                if not item: continue
                
                keyword_map[item] = {'category': category, 'field': field}
                
                # Also map parenthesized content?
                # User example: "CDO（最高デジタル責任者）" -> "CDO（最高デジタル責任者）"
                # They didn't say split inner, they said "CDO...、eSports" -> "CDO..." and "eSports".
                # So my previous split was correct, but I should be careful not to over-split.
                
                # I will NOT split the content inside parens or the parens themselves unless they appear as separate items.
                # The user's request implies the "Knowledge Item" column contains multiple keywords separated by "、".
                # So "CDO（最高デジタル責任者）" is ONE keyword.
                
        return df, keyword_map
    except Exception as e:
        print(f"Error loading syllabus: {e}")
        return None, {}

def apply_syllabus():
    df, keyword_map = load_syllabus()
    if df is None: return

    print(f"Loaded {len(keyword_map)} unique keywords from syllabus.")
    
    with open(json_path, 'r', encoding='utf-8') as f:
        questions = json.load(f)
        
    updated_count = 0
    covered_keywords = set()
    
    # 1. Update Questions
    for q in questions:
        text_content = q.get('text', '') + " " + q.get('explanation', '')
        current_keywords = set(q.get('keywords', []))
        
        # We need to preserve manual keywords too? 
        # For now, let's keep existing ones and ADD matches.
        
        sorted_keywords = sorted(keyword_map.keys(), key=len, reverse=True)
        
        matched_field = None
        matched_category = None
        
        for kw in sorted_keywords:
            # Simple substring match
            if kw in text_content:
                current_keywords.add(kw)
                covered_keywords.add(kw)
                
                if not matched_field:
                    matched_field = keyword_map[kw]['field']
                    matched_category = keyword_map[kw]['category']
        
        # Also check if existing keywords are in syllabus map (manual tags that match syllabus)
        for k in current_keywords:
            if k in keyword_map:
                covered_keywords.add(k)
        
        q['keywords'] = list(current_keywords)
        
        if matched_field:
            q['field'] = matched_field
            q['category'] = matched_category
            
        # For this turn, simply counting if we touched it is hard because we re-run.
        # Let's just save.
        
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=4, ensure_ascii=False)

    print(f"Questions updated.")
    
    # 2. Generate Syllabus JSON for UI
    # Structure: array of objects corresponding to rows, with 'isCovered' flag for keywords.
    syllabus_data = []
    
    # Iterate DataFrame to preserve order
    for _, row in df.iterrows():
        items_str = row['知識項目']
        keywords_in_row = []
        if not pd.isna(items_str):
             raw_items = re.split(r'[、]', str(items_str))
             for item in raw_items:
                 item = item.strip()
                 if item:
                     keywords_in_row.append({
                         'keyword': item,
                         'covered': item in covered_keywords
                     })
        
        syllabus_data.append({
            'category': row['区分'],
            'macro': row['大分類'],
            'micro': row['中分類'],
            'description': row['小分類（説明）'],
            'keywords': keywords_in_row
        })
        
    syllabus_json_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\syllabus.json'
    with open(syllabus_json_path, 'w', encoding='utf-8') as f:
        json.dump(syllabus_data, f, indent=4, ensure_ascii=False)
        
    print(f"Syllabus data saved with coverage info.")

if __name__ == "__main__":
    apply_syllabus()
