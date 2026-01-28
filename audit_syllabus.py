import json
import os

def audit_syllabus():
    syllabus_path = 'src/data/syllabus.json'
    questions_path = 'src/data/questions.json'
    
    with open(syllabus_path, 'r', encoding='utf-8') as f:
        syllabus_data = json.load(f)
        
    with open(questions_path, 'r', encoding='utf-8') as f:
        questions_data = json.load(f)
        
    # Collect all syllabus keywords
    syllabus_keywords = set()
    for item in syllabus_data:
        for k in item['keywords']:
            syllabus_keywords.add(k['keyword'])
            
    # Collect all covered keywords in questions
    covered_keywords = set()
    for q in questions_data:
        if 'keywords' in q:
            for k in q['keywords']:
                covered_keywords.add(k)
                
    missing_keywords = syllabus_keywords - covered_keywords
    
    print(f"Total syllabus keywords: {len(syllabus_keywords)}")
    print(f"Covered keywords: {len(syllabus_keywords - missing_keywords)}")
    print(f"Missing keywords: {len(missing_keywords)}")
    print("\nMissing Keywords List:")
    for k in sorted(list(missing_keywords)):
        print(f"- {k}")

if __name__ == "__main__":
    audit_syllabus()
