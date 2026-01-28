import json
import os

# Define categories mapping logic
def determine_field(question):
    # Already has field?
    if 'field' in question:
        return question['field']
    
    category = question.get('category', '')
    text = question.get('text', '')
    keywords = question.get('keywords', [])
    kw_str = " ".join(keywords)
    
    # Logic for Business
    if category == 'ビジネス':
        if any(k in kw_str for k in ['2025年の崖', 'DXレポート', '経済産業省']):
            return 'DX推進・政策'
        if any(k in kw_str for k in ['デザイン思考', 'アジャイル', 'スクラム', 'リーン', 'MVP', 'DevOps']):
            return '開発手法・プロジェクト管理'
        if any(k in kw_str for k in ['サブスクリプション', 'シェアリング', 'ロングテール', 'フリーミアム', 'D2C', 'ビジネスモデル']):
            return 'ビジネストレンド'
        if any(k in kw_str for k in ['マーケティング', 'カスタマージャーニー', 'DMP']):
            return 'デジタルマーケティング'
        if any(k in kw_str for k in ['SDGs', 'ESG', 'CSR']):
            return 'CSR・社会貢献'
        if any(k in kw_str for k in ['CDO', '組織', '人材', 'BPO']):
            return '組織・人材・戦略'
        return 'ビジネストレンド' # Default for Business

    # Logic for Technology
    if category == '技術':
        if any(k in kw_str for k in ['AI', 'ディープラーニング', '機械学習', '生成AI']):
            return 'AI・データサイエンス'
        if any(k in kw_str for k in ['クラウド', 'SaaS', 'PaaS', 'IaaS', 'エッジ', 'サーバー']):
            return 'クラウド・インフラ'
        if any(k in kw_str for k in ['セキュリティ', '攻撃', 'ゼロトラスト', 'CSIRT']):
            return 'サイバーセキュリティ'
        if any(k in kw_str for k in ['IoT', '通信', '5G', 'LPWA', 'センサー']):
            return 'IoT・ネットワーク'
        if any(k in kw_str for k in ['ブロックチェーン', 'NFT', 'Web3']):
            return 'ブロックチェーン'
        if any(k in kw_str for k in ['VR', 'AR', 'XR', 'デジタルツイン']):
            return 'デジタル技術・UI/UX'
        return 'IT先端技術トレンド' # Default for Tech

    return category

# Load Data
file_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\questions.json'

try:
    with open(file_path, 'r', encoding='utf-8') as f:
        questions = json.load(f)
    
    # Update Data
    updated_count = 0
    for q in questions:
        new_field = determine_field(q)
        if 'field' not in q or q['field'] != new_field:
            q['field'] = new_field
            updated_count += 1
            
    # Save Data
    with open(file_path, 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=4, ensure_ascii=False)
        
    print(f"Successfully updated {updated_count} questions with new fields.")

except Exception as e:
    print(f"Error: {e}")
