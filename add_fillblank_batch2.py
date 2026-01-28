import json

# Fill-in-the-blank questions - Batch 2 (Additional 20 questions)
fillblank_batch2 = [
    {
        "keyword": "5G",
        "text": "5G（第5世代移動通信システム）に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\n5Gは、【A】、【B】、多数同時接続を特徴とする次世代通信規格である。",
        "options": [
            "【A】高速大容量　【B】低遅延",
            "【A】低速　【B】高遅延",
            "【A】高速大容量　【B】高コスト",
            "【A】省電力　【B】低品質"
        ],
        "correct": 0,
        "explanation": "5Gの3大特徴は、高速大容量（eMBB）、低遅延（URLLC）、多数同時接続（mMTC）です。"
    },
    {
        "keyword": "サイバーセキュリティ",
        "text": "サイバーセキュリティに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nサイバーセキュリティは、【A】を守るため、【B】などの脅威から保護する取り組みである。",
        "options": [
            "【A】情報資産　【B】サイバー攻撃やマルウェア",
            "【A】建物　【B】地震",
            "【A】情報資産　【B】停電",
            "【A】人材　【B】退職"
        ],
        "correct": 0,
        "explanation": "サイバーセキュリティは、情報資産をサイバー攻撃、マルウェア、不正アクセスなどから守る活動です。"
    },
    {
        "keyword": "アジャイル",
        "text": "アジャイル開発に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nアジャイル開発は、【A】で開発を繰り返し、【B】を重視する手法である。",
        "options": [
            "【A】短いサイクル（イテレーション）　【B】変化への対応",
            "【A】長期計画　【B】文書作成",
            "【A】短いサイクル（イテレーション）　【B】計画遵守",
            "【A】一括開発　【B】仕様の固定"
        ],
        "correct": 0,
        "explanation": "アジャイルは、短期間のイテレーションで開発し、変化に柔軟に対応することを重視します。"
    },
    {
        "keyword": "API",
        "text": "API（Application Programming Interface）に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nAPIは、【A】間でデータや機能を連携させるための【B】である。",
        "options": [
            "【A】異なるソフトウェア　【B】インターフェース（仕様）",
            "【A】人間　【B】マニュアル",
            "【A】異なるソフトウェア　【B】ハードウェア",
            "【A】データベース　【B】テーブル"
        ],
        "correct": 0,
        "explanation": "APIは、ソフトウェア同士が連携するための窓口・仕様であり、機能やデータを外部から利用可能にします。"
    },
    {
        "keyword": "RPA",
        "text": "RPA（Robotic Process Automation）に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nRPAは、【A】をソフトウェアロボットで自動化し、【B】を実現する技術である。",
        "options": [
            "【A】定型的な事務作業　【B】業務効率化",
            "【A】創造的な仕事　【B】芸術作品の制作",
            "【A】定型的な事務作業　【B】売上増加",
            "【A】経営判断　【B】意思決定"
        ],
        "correct": 0,
        "explanation": "RPAは、データ入力や転記などの定型業務を自動化し、人手不足の解消や業務効率化に貢献します。"
    },
    {
        "keyword": "ブロックチェーン",
        "text": "ブロックチェーンに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nブロックチェーンは、【A】の元帳であり、2者間の取引を効率的かつ【B】な方法で記録することができ、改ざん困難な記録の方式として通貨以外への応用もある。",
        "options": [
            "【A】オープンな分散型　【B】検証可能",
            "【A】集中型　【B】検証可能",
            "【A】オープンな分散型　【B】高速",
            "【A】集中型　【B】高速"
        ],
        "correct": 0,
        "explanation": "ブロックチェーンは、分散型台帳技術であり、取引履歴を参加者全員で共有・検証することで改ざんを防ぎます。"
    },
    {
        "keyword": "Society 5.0",
        "text": "Society 5.0に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nSociety 5.0は、【A】と【B】を高度に融合させた、人間中心の超スマート社会を目指す日本の構想である。",
        "options": [
            "【A】サイバー空間　【B】フィジカル空間（現実世界）",
            "【A】都市　【B】農村",
            "【A】サイバー空間　【B】宇宙",
            "【A】過去　【B】未来"
        ],
        "correct": 0,
        "explanation": "Society 5.0は、IoTで現実世界のデータを集め、AIで分析し、その結果を現実にフィードバックする社会です。"
    },
    {
        "keyword": "オープンイノベーション",
        "text": "オープンイノベーションに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nオープンイノベーションは、【A】と連携し、【B】を活用して革新を生み出す手法である。",
        "options": [
            "【A】外部の組織や個人　【B】外部の知識や技術",
            "【A】社内のみ　【B】自社技術のみ",
            "【A】外部の組織や個人　【B】自社の秘密情報",
            "【A】競合他社　【B】機密データ"
        ],
        "correct": 0,
        "explanation": "自前主義を脱却し、外部との協業（産学連携、スタートアップとの連携など）で新価値を創出します。"
    },
    {
        "keyword": "デジタルツイン",
        "text": "デジタルツインに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nデジタルツインは、【A】を【B】上に再現し、シミュレーションや最適化を行う技術である。",
        "options": [
            "【A】現実世界の物理的対象　【B】デジタル空間",
            "【A】仮想キャラクター　【B】ゲーム",
            "【A】現実世界の物理的対象　【B】紙",
            "【A】過去のデータ　【B】記録媒体"
        ],
        "correct": 0,
        "explanation": "工場や都市などをデジタル空間に双子のように再現し、将来予測や最適化を行います。"
    },
    {
        "keyword": "サブスクリプション",
        "text": "サブスクリプションモデルに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nサブスクリプションは、【A】ではなく、【B】に対して料金を支払うビジネスモデルである。",
        "options": [
            "【A】製品の所有権　【B】一定期間の利用権",
            "【A】利用権　【B】所有権",
            "【A】製品の所有権　【B】広告視聴",
            "【A】サービス　【B】製品購入"
        ],
        "correct": 0,
        "explanation": "音楽配信（Spotify）、動画配信（Netflix）、ソフトウェア（Microsoft 365）などが代表例です。"
    },
    {
        "keyword": "シェアリングエコノミー",
        "text": "シェアリングエコノミーに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nシェアリングエコノミーは、【A】を【B】を介して他者と共有する経済モデルである。",
        "options": [
            "【A】個人や企業の遊休資産　【B】インターネット",
            "【A】新品　【B】店舗",
            "【A】個人や企業の遊休資産　【B】郵便",
            "【A】公共財　【B】税金"
        ],
        "correct": 0,
        "explanation": "Airbnb（民泊）、Uber（配車）、シェアサイクルなど、所有から利用へのシフトを促します。"
    },
    {
        "keyword": "フィンテック",
        "text": "フィンテック（FinTech）に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nフィンテックは、【A】と【B】を組み合わせた造語で、IT技術を活用した革新的な金融サービスを指す。",
        "options": [
            "【A】Finance（金融）　【B】Technology（技術）",
            "【A】Food（食品）　【B】Technology（技術）",
            "【A】Finance（金融）　【B】Telecommunication（通信）",
            "【A】Fashion（ファッション）　【B】Technology（技術）"
        ],
        "correct": 0,
        "explanation": "モバイル決済、ロボアドバイザー、クラウドファンディングなどが含まれます。"
    },
    {
        "keyword": "MaaS",
        "text": "MaaS（Mobility as a Service）に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nMaaSは、【A】を統合し、【B】で利用できるようにするサービスである。",
        "options": [
            "【A】複数の交通手段　【B】一つのアプリ",
            "【A】自家用車のみ　【B】購入",
            "【A】複数の交通手段　【B】複数のアプリ",
            "【A】飛行機　【B】空港"
        ],
        "correct": 0,
        "explanation": "電車、バス、タクシー、シェアサイクルなどを一括で検索・予約・決済できるサービスです。"
    },
    {
        "keyword": "スマートシティ",
        "text": "スマートシティに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nスマートシティは、【A】を活用して都市インフラを最適化し、【B】を向上させる都市である。",
        "options": [
            "【A】IoT・AI・ビッグデータ　【B】住民の生活の質（QoL）",
            "【A】紙の地図　【B】交通渋滞",
            "【A】IoT・AI・ビッグデータ　【B】建設コスト",
            "【A】人力　【B】労働時間"
        ],
        "correct": 0,
        "explanation": "エネルギー、交通、防災、行政サービスなどをデータ連携で効率化します。"
    },
    {
        "keyword": "SDGs",
        "text": "SDGs（持続可能な開発目標）に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nSDGsは、【A】年までに達成を目指す【B】の国際目標である。",
        "options": [
            "【A】2030　【B】17の目標",
            "【A】2050　【B】10の目標",
            "【A】2030　【B】5の目標",
            "【A】2025　【B】20の目標"
        ],
        "correct": 0,
        "explanation": "2015年の国連サミットで採択され、貧困・気候変動・教育など17の目標が設定されています。"
    },
    {
        "keyword": "カーボンニュートラル",
        "text": "カーボンニュートラルに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nカーボンニュートラルは、【A】の排出量と【B】を差し引きして、実質的にゼロにすることである。",
        "options": [
            "【A】温室効果ガス　【B】吸収・除去量",
            "【A】水　【B】蒸発量",
            "【A】温室効果ガス　【B】生産量",
            "【A】廃棄物　【B】リサイクル量"
        ],
        "correct": 0,
        "explanation": "2050年までの実現が多くの国・企業で目標とされている脱炭素社会の重要概念です。"
    },
    {
        "keyword": "ESG",
        "text": "ESG投資に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nESGは、【A】、【B】、Governance（企業統治）の3つの観点を考慮した投資手法である。",
        "options": [
            "【A】Environment（環境）　【B】Social（社会）",
            "【A】Economy（経済）　【B】Sales（売上）",
            "【A】Environment（環境）　【B】Speed（速度）",
            "【A】Energy（エネルギー）　【B】Security（安全）"
        ],
        "correct": 0,
        "explanation": "短期的な利益だけでなく、環境・社会・ガバナンスの観点から企業を評価する投資スタイルです。"
    },
    {
        "keyword": "DaaS",
        "text": "DaaS（Desktop as a Service）に関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nDaaSは、【A】上の仮想デスクトップ環境を【B】で利用するサービスである。",
        "options": [
            "【A】クラウド　【B】インターネット経由",
            "【A】ローカルPC　【B】直接",
            "【A】クラウド　【B】CD-ROM",
            "【A】サーバールーム　【B】物理的に訪問"
        ],
        "correct": 0,
        "explanation": "テレワーク環境の整備やセキュリティ対策として、仮想デスクトップをクラウドで提供します。"
    },
    {
        "keyword": "ゼロトラスト",
        "text": "ゼロトラストセキュリティに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\nゼロトラストは、【A】という前提を捨て、【B】を常に検証するセキュリティモデルである。",
        "options": [
            "【A】社内ネットワークは安全　【B】全てのアクセス",
            "【A】全てが危険　【B】外部アクセスのみ",
            "【A】社内ネットワークは安全　【B】管理者のみ",
            "【A】クラウドは安全　【B】オンプレミスのみ"
        ],
        "correct": 0,
        "explanation": "テレワークやクラウド利用の拡大により、境界防御では不十分となり、全てを疑う新モデルが必要になりました。"
    },
    {
        "keyword": "量子コンピュータ",
        "text": "量子コンピュータに関する以下の記述中の【A】と【B】に入る適切な言葉を選びなさい。\n\n量子コンピュータは、【A】を利用し、従来のコンピュータでは解けない【B】を高速に解くことができる。",
        "options": [
            "【A】量子力学の原理（重ね合わせ・もつれ）　【B】複雑な最適化問題",
            "【A】電気回路　【B】四則演算",
            "【A】量子力学の原理（重ね合わせ・もつれ）　【B】文書作成",
            "【A】磁気　【B】データ保存"
        ],
        "correct": 0,
        "explanation": "暗号解読、創薬、物流最適化など、組み合わせ爆発が起きる問題で威力を発揮します。"
    }
]

def add_fillblank_batch2():
    input_path = r'c:\Users\Masaru2_Sasaki\.gemini\antigravity\scratch\dx-kentei-app\src\data\questions.json'
    
    with open(input_path, 'r', encoding='utf-8') as f:
        existing_questions = json.load(f)
    
    start_id = max(q['id'] for q in existing_questions) + 1
    
    new_questions = []
    for item in fillblank_batch2:
        q = {
            "id": start_id,
            "category": "ビジネス" if "ビジネス" in item.get("category", "") else "技術",
            "text": item["text"],
            "options": item["options"],
            "correctAnswer": item["correct"],
            "explanation": item["explanation"],
            "keywords": [item["keyword"]],
            "field": "IT先端技術トレンド",
            "questionType": "fillblank"
        }
        new_questions.append(q)
        start_id += 1
    
    all_questions = existing_questions + new_questions
    
    with open(input_path, 'w', encoding='utf-8') as f:
        json.dump(all_questions, f, indent=4, ensure_ascii=False)
    
    print(f"Added {len(new_questions)} fill-blank questions (Batch 2)")
    print(f"Total questions: {len(all_questions)}")
    print(f"Total fill-blank questions: {sum(1 for q in all_questions if q.get('questionType') == 'fillblank')}")

if __name__ == "__main__":
    add_fillblank_batch2()
