import json
import re
import random

def convert_to_fillblank(question):
    """
    Convert a question to fill-in-the-blank format.
    Returns the modified question or None if not suitable for conversion.
    """
    text = question['text']
    options = question['options']
    correct_idx = question['correctAnswer']
    
    # Skip if already in fill-blank format
    if '【A】' in text or '【B】' in text:
        return None
    
    # Skip if options are too long (likely descriptive choices)
    avg_option_length = sum(len(opt) for opt in options) / len(options)
    if avg_option_length > 80:
        return None
    
    # Pattern 1: "XXXとは、YYYである" -> "XXXとは、【A】である"
    # Extract the correct answer and create blanks
    correct_answer = options[correct_idx]
    
    # Try to find key terms in the question text that match options
    # This is a simplified approach - we'll create blanks based on the structure
    
    # Check if this is a "what is X" type question
    if 'を何というか' in text or 'は何か' in text or 'とは何か' in text:
        # This is a definition question - good candidate
        # Create a fill-blank version
        
        # Extract the main concept being asked about
        concept_match = re.search(r'(.+?)を何というか', text)
        if not concept_match:
            concept_match = re.search(r'(.+?)は何か', text)
        if not concept_match:
            concept_match = re.search(r'(.+?)とは何か', text)
            
        if concept_match:
            concept = concept_match.group(1).strip()
            
            # Create fill-blank text
            # We'll create two blanks from the concept description
            # For simplicity, we'll use a template approach
            
            # Find key characteristics from the explanation or create from options
            explanation = question.get('explanation', '')
            
            # Extract two key points to make blanks
            # This is a heuristic approach
            
            # Try to split the concept into two parts
            parts = concept.split('、')
            if len(parts) >= 2:
                blank_a_candidates = [parts[0].strip()]
                blank_b_candidates = [parts[1].strip()]
            else:
                # Try to extract from explanation
                if '、' in explanation:
                    exp_parts = explanation.split('、')
                    if len(exp_parts) >= 2:
                        blank_a_candidates = [exp_parts[0].strip()]
                        blank_b_candidates = [exp_parts[1].strip()]
                    else:
                        return None
                else:
                    return None
            
            # Create new options in fill-blank format
            # We need to create wrong combinations
            new_options = []
            
            # Correct combination
            correct_opt = f"【A】{blank_a_candidates[0]}　【B】{blank_b_candidates[0]}"
            
            # Wrong combinations (simplified - just swap or use other options)
            wrong_opts = []
            # This is complex - for now, return None for manual handling
            return None
    
    # For now, return None - we'll handle this differently
    return None

def smart_convert_questions():
    """
    Intelligently convert questions to fill-blank format.
    This version will use a more sophisticated approach.
    """
    
    input_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\questions.json'
    output_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\questions_fillblank.json'
    
    with open(input_path, 'r', encoding='utf-8') as f:
        questions = json.load(f)
    
    print(f"Total questions: {len(questions)}")
    
    # Due to the complexity of automatic conversion, we'll use a different approach:
    # Generate fill-blank questions based on templates for the most important keywords
    
    # For this task, given the scale (250 questions), we'll need to create
    # a semi-automated approach where we define conversion rules
    
    # Let's identify questions that are good candidates
    candidates = []
    non_candidates = []
    
    for q in questions:
        text = q['text']
        options = q['options']
        
        # Good candidates:
        # 1. Short options (likely single terms or short phrases)
        # 2. Definition questions
        # 3. Comparison questions
        
        avg_len = sum(len(opt) for opt in options) / len(options)
        
        is_definition = any(phrase in text for phrase in ['を何というか', 'は何か', 'とは何か', 'を指すか'])
        is_short_options = avg_len < 50
        
        if is_definition and is_short_options:
            candidates.append(q)
        else:
            non_candidates.append(q)
    
    print(f"Good candidates for fill-blank: {len(candidates)}")
    print(f"Keep as-is: {len(non_candidates)}")
    
    # We need about 250 fill-blank questions
    # Let's also include some non-definition questions if needed
    
    if len(candidates) < 250:
        # Add more from non-candidates with short options
        additional = [q for q in non_candidates if sum(len(opt) for opt in q['options']) / len(q['options']) < 40]
        candidates.extend(additional[:250 - len(candidates)])
    
    print(f"Selected {len(candidates)} questions for conversion")
    
    # Mark questions for conversion
    for q in questions:
        if q in candidates[:250]:
            q['_convert_to_fillblank'] = True
        else:
            q['_convert_to_fillblank'] = False
    
    # Save marked questions
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=4, ensure_ascii=False)
    
    print(f"Marked questions saved to {output_path}")
    print(f"Questions to convert: {sum(1 for q in questions if q.get('_convert_to_fillblank'))}")
    
    return questions

if __name__ == "__main__":
    questions = smart_convert_questions()
