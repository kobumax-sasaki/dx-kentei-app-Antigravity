import json
import os

def audit_syllabus_quality():
    syllabus_path = 'src/data/syllabus.json'
    questions_path = 'src/data/questions.json'
    
    with open(syllabus_path, 'r', encoding='utf-8') as f:
        syllabus_data = json.load(f)
        
    with open(questions_path, 'r', encoding='utf-8') as f:
        questions_data = json.load(f)
        
    # Create lookup map for explanations
    keyword_to_explanation = {}
    for q in questions_data:
        if 'keywords' in q and 'explanation' in q:
            for k in q['keywords']:
                keyword_to_explanation[k] = q['explanation']
                
    missing_explanation = []
    undetailed_explanation = []
    
    for item in syllabus_data:
        for k in item['keywords']:
            kw = k['keyword']
            if kw not in keyword_to_explanation:
                missing_explanation.append(kw)
            else:
                exp = keyword_to_explanation[kw]
                # Check for standardized markers
                has_std_markers = "【背景】" in exp and "【現状】" in exp and "【今後】" in exp
                
                if not has_std_markers or len(exp) < 150:
                    undetailed_explanation.append(kw)
                    
    print(f"Total syllabus keywords: {len(syllabus_data[0]['keywords']) + sum(len(item['keywords']) for item in syllabus_data[1:])}") # Approximate total
    # Actually count them correctly
    total_kw = 0
    for item in syllabus_data:
        total_kw += len(item['keywords'])
    
    print(f"Total keywords: {total_kw}")
    print(f"Missing in questions.json: {len(missing_explanation)}")
    print(f"Lacking detail (structural): {len(undetailed_explanation)}")
    
    print("\nLacking Detail Keywords List:")
    for k in sorted(undetailed_explanation):
        print(f"- {k}")

if __name__ == "__main__":
    audit_syllabus_quality()
