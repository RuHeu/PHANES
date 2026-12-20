import { initializeApp } from
    "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import {
    getDatabase,
    ref,
    set,
    onValue,
    serverTimestamp
} from
    "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyA7Zp34JTAOvJYJMrt2kd2l02xu8PGbImc",
    authDomain: "phanes-f2dc1.firebaseapp.com",
    databaseURL: "https://phanes-f2dc1-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "phanes-f2dc1",
    storageBucket: "phanes-f2dc1.firebasestorage.app",
    messagingSenderId: "610075659476",
    appId: "1:610075659476:web:b7c375927c6dbe70b43f41"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const sharedResultRef = ref(database, "sharedDraw/latest");


const char = [
    { name: "아나스타샤", image: "images/character/Anastasya.webp", tier: "5" },
    { name: "다니카", image: "images/character/Danica.webp", tier: "5" },
    { name: "미탸", image: "images/character/Mitya.webp", tier: "5" },
    { name: "발레리", image: "images/character/Valeriy.webp", tier: "4" },
    { name: "보댜니차", image: "images/character/Vodyanitsa.webp", tier: "5" },
    { name: "베스나", image: "images/character/Vesna.webp", tier: "5" },
    { name: "오데트", image: "images/character/Odette.webp", tier: "5" },
    { name: "알료샤", image: "images/character/Alyosha.webp", tier: "4" },
    { name: "산드로네", image: "images/character/Sandrone.webp", tier: "5" },
    { name: "로엔", image: "images/character/Lohen.webp", tier: "5" },
    { name: "니콜", image: "images/character/Nicole.webp", tier: "5" },
    { name: "프루네", image: "images/character/Prune.webp", tier: "4" },
    { name: "린네아", image: "images/character/Linnea.webp", tier: "5" },
    { name: "바르카", image: "images/character/Varka.webp", tier: "5" },
    { name: "자백", image: "images/character/Zibai.webp", tier: "5" },
    { name: "일루가", image: "images/character/Illuga.webp", tier: "4" },
    { name: "콜롬비나", image: "images/character/Columbina.webp", tier: "5" },
    { name: "두린", image: "images/character/Durin.webp", tier: "5" },
    { name: "야호다", image: "images/character/Jahoda.webp", tier: "4" },
    { name: "네페르", image: "images/character/Nefer.webp", tier: "5" },
    { name: "별인형 ・ 여성", image: "images/character/Manekina.webp", tier: "3" },
    { name: "별인형 ・ 남성", image: "images/character/Manekin.webp", tier: "3" },
    { name: "플린스", image: "images/character/Flins.webp", tier: "5" },
    { name: "라우마", image: "images/character/Lauma.webp", tier: "5" },
    { name: "아이노", image: "images/character/Aino.webp", tier: "4" },
    { name: "이네파", image: "images/character/Ineffa.webp", tier: "5" },
    { name: "스커크", image: "images/character/Skirk.webp", tier: "5" },
    { name: "달리아", image: "images/character/Dahlia.webp", tier: "4" },
    { name: "에스코피에", image: "images/character/Escoffier.webp", tier: "5" },
    { name: "이파", image: "images/character/Ifa.webp", tier: "4" },
    { name: "바레사", image: "images/character/Varesa.webp", tier: "5" },
    { name: "얀사", image: "images/character/Iansan.webp", tier: "4" },
    { name: "유메미즈키 미즈키", image: "images/character/Yumemizuki_Mizuki.webp", tier: "5" },
    { name: "남연", image: "images/character/Lan_Yan.webp", tier: "4" },
    { name: "시틀라리", image: "images/character/Citlali.webp", tier: "5" },
    { name: "마비카", image: "images/character/Mavuika.webp", tier: "5" },
    { name: "차스카", image: "images/character/Chasca.webp", tier: "5" },
    { name: "올로룬", image: "images/character/Ororon.webp", tier: "4" },
    { name: "실로닌", image: "images/character/Xilonen.webp", tier: "5" },
    { name: "키니치", image: "images/character/Kinich.webp", tier: "5" },
    { name: "말라니", image: "images/character/Mualani.webp", tier: "5" },
    { name: "카치나", image: "images/character/Kachina.webp", tier: "4" },
    { name: "에밀리", image: "images/character/Emilie.webp", tier: "5" },
    { name: "시그윈", image: "images/character/Sigewinne.webp", tier: "5" },
    { name: "클로린드", image: "images/character/Clorinde.webp", tier: "5" },
    { name: "세토스", image: "images/character/Sethos.webp", tier: "4" },
    { name: "아를레키노", image: "images/character/Arlecchino.webp", tier: "5" },
    { name: "치오리", image: "images/character/Chiori.webp", tier: "5" },
    { name: "한운", image: "images/character/Xianyun.webp", tier: "5" },
    { name: "가명", image: "images/character/Gaming.webp", tier: "4" },
    { name: "슈브르즈", image: "images/character/Chevreuse.webp", tier: "4" },
    { name: "나비아", image: "images/character/Navia.webp", tier: "5" },
    { name: "푸리나", image: "images/character/Furina.webp", tier: "5" },
    { name: "샤를로트", image: "images/character/Charlotte.webp", tier: "4" },
    { name: "라이오슬리", image: "images/character/Wriothesley.webp", tier: "5" },
    { name: "느비예트", image: "images/character/Neuvillette.webp", tier: "5" },
    { name: "프레미네", image: "images/character/Freminet.webp", tier: "4" },
    { name: "리니", image: "images/character/Lyney.webp", tier: "5" },
    { name: "리넷", image: "images/character/Lynette.webp", tier: "4" },
    { name: "키라라", image: "images/character/Kirara.webp", tier: "4" },
    { name: "백출", image: "images/character/Baizhu.webp", tier: "5" },
    { name: "카베", image: "images/character/Kaveh.webp", tier: "4" },
    { name: "미카", image: "images/character/Mika.webp", tier: "4" },
    { name: "데히야", image: "images/character/Dehya.webp", tier: "5" },
    { name: "알하이탐", image: "images/character/Alhaitham.webp", tier: "5" },
    { name: "요요", image: "images/character/Yaoyao.webp", tier: "4" },
    { name: "방랑자", image: "images/character/Wanderer.webp", tier: "5" },
    { name: "파루잔", image: "images/character/Faruzan.webp", tier: "4" },
    { name: "레일라", image: "images/character/Layla.webp", tier: "4" },
    { name: "나히다", image: "images/character/Nahida.webp", tier: "5" },
    { name: "닐루", image: "images/character/Nilou.webp" , tier: "5"},
    { name: "사이노", image: "images/character/Cyno.webp", tier: "5" },
    { name: "캔디스", image: "images/character/Candace.webp", tier: "4" },
    { name: "도리", image: "images/character/Dori.webp", tier: "4" },
    { name: "타이나리", image: "images/character/Tighnari.webp", tier: "5" },
    { name: "콜레이", image: "images/character/Collei.webp", tier: "4" },
    { name: "시카노인 헤이조", image: "images/character/Shikanoin_Heizou.webp", tier: "4" },
    { name: "쿠키 시노부", image: "images/character/Kuki_Shinobu.webp", tier: "4" },
    { name: "야란", image: "images/character/Yelan.webp", tier: "5" },
    { name: "카미사토 아야토", image: "images/character/Kamisato_Ayato.webp", tier: "5" },
    { name: "야에 미코", image: "images/character/Yae_Miko.webp", tier: "5" },
    { name: "신학", image: "images/character/Shenhe.webp", tier: "5" },
    { name: "운근", image: "images/character/Yun_Jin.webp", tier: "4" },
    { name: "아라타키 이토", image: "images/character/Arataki_Itto.webp", tier: "5" },
    { name: "고로", image: "images/character/Gorou.webp", tier: "4" },
    { name: "토마", image: "images/character/Thoma.webp", tier: "4" },
    { name: "산고노미야 코코미", image: "images/character/Sangonomiya_Kokomi.webp", tier: "5" },
    { name: "라이덴 쇼군", image: "images/character/Raiden_Shogun.webp", tier: "5" },
    { name: "쿠죠 사라", image: "images/character/Kujou_Sara.webp", tier: "4" },
    { name: "에일로이", image: "images/character/Aloy.webp", tier: "3" },
    { name: "요이미야", image: "images/character/Yoimiya.webp", tier: "5" },
    { name: "사유", image: "images/character/Sayu.webp", tier: "4" },
    { name: "카미사토 아야카", image: "images/character/Kamisato_Ayaka.webp", tier: "5" },
    { name: "카에데하라 카즈하", image: "images/character/Kaedehara_Kazuha.webp", tier: "5" },
    { name: "유라", image: "images/character/Eula.webp", tier: "5" },
    { name: "연비", image: "images/character/Yanfei.webp", tier: "4" },
    { name: "로자리아", image: "images/character/Rosaria.webp", tier: "4" },
    { name: "호두", image: "images/character/Hu_Tao.webp", tier: "5" },
    { name: "소", image: "images/character/Xiao.webp", tier: "5" },
    { name: "감우", image: "images/character/Ganyu.webp", tier: "5" },
    { name: "알베도", image: "images/character/Albedo.webp", tier: "5" },
    { name: "종려", image: "images/character/Zhongli.webp", tier: "5" },
    { name: "신염", image: "images/character/Xinyan.webp", tier: "4" },
    { name: "타르탈리아", image: "images/character/Tartaglia.webp", tier: "5" },
    { name: "디오나", image: "images/character/Diona.webp", tier: "4" },
    { name: "클레", image: "images/character/Klee.webp", tier: "5" },
    { name: "벤티", image: "images/character/Venti.webp", tier: "5" },
    { name: "각청", image: "images/character/Keqing.webp", tier: "5" },
    { name: "모나", image: "images/character/Mona.webp", tier: "5" },
    { name: "치치", image: "images/character/Qiqi.webp", tier: "5" },
    { name: "다이루크", image: "images/character/Diluc.webp", tier: "5" },
    { name: "진", image: "images/character/Jean.webp", tier: "5" },
    { name: "설탕", image: "images/character/Sucrose.webp", tier: "4" },
    { name: "중운", image: "images/character/Chongyun.webp", tier: "4" },
    { name: "노엘", image: "images/character/Noelle.webp", tier: "4" },
    { name: "베넷", image: "images/character/Bennett.webp", tier: "4" },
    { name: "피슬", image: "images/character/Fischl.webp", tier: "4" },
    { name: "응광", image: "images/character/Ningguang.webp", tier: "4" },
    { name: "행추", image: "images/character/Xingqiu.webp", tier: "4" },
    { name: "북두", image: "images/character/Beidou.webp", tier: "4" },
    { name: "향릉", image: "images/character/Xiangling.webp", tier: "4" },
    { name: "레이저", image: "images/character/Razor.webp", tier: "4" },
    { name: "바바라", image: "images/character/Barbara.webp", tier: "4" },
    { name: "리사", image: "images/character/Lisa.webp", tier: "4" },
    { name: "케이아", image: "images/character/Kaeya.webp", tier: "4" },
    { name: "엠버", image: "images/character/Amber.webp", tier: "4" },
    { name: "여행자", image: "images/character/Traveler.webp", tier: "5" }
];

const bos = [
    { name: "무상의 불", image: "images/boss/Pyro_Hypo.webp" },
    { name: "무상의 물", image: "images/boss/Hydro_Hypo.webp" },
    { name: "무상의 바람", image: "images/boss/Anemo_Hypo.webp" },
    { name: "무상의 뇌전", image: "images/boss/Electro_Hypo.webp" },
    { name: "무상의 풀", image: "images/boss/Dendro_Hypo.webp" },
    { name: "무상의 얼음", image: "images/boss/Cryo_Hypo.webp" },
    { name: "무상의 바위", image: "images/boss/Geo_Hypo.webp" },
    { name: "로데이아", image: "images/boss/Oceanid.webp" },
    { name: "뇌음의 권현", image: "images/boss/Thunder_Manifestation.webp" },
    { name: "물의 환인간", image: "images/boss/Hydro_Tulpa.webp" },
    { name: "황금 늑대왕", image: "images/boss/Golden_Wolflord.webp" },
    { name: "그윽한 의태 식물", image: "images/boss/Tenebrous_Papilla.webp" },
    { name: "영겁의 드레이크", image: "images/boss/Aeonblight_Drake.webp" },
    { name: "반영구 제어 매트릭스", image: "images/boss/ASIMON.webp" },
    { name: "코펠리아의 장송", image: "images/boss/Dirge_of_Coppelia.webp" },
    { name: "코펠리우스의 겁벌", image: "images/boss/Nemesis_of_Coppelius.webp" },
    { name: "실험성 역장 발생 장치", image: "images/boss/Field_Generator.webp" },
    { name: "꼭두각시 검귀", image: "images/boss/Maguu_Kenki.webp" },
    { name: "비밀근원 기계 ・ 구축기", image: "images/boss/Configuration_Device.webp" },
    { name: "폭염 나무", image: "images/boss/Pyro_Regi.webp" },
    { name: "번개 나무", image: "images/boss/Electro_Regi.webp" },
    { name: "얼음 나무", image: "images/boss/Cryo_Regi.webp" },
    { name: "고대 바위 용 도마뱀", image: "images/boss/Primo_Geovishap.webp" },
    { name: "공포의 취령 버섯", image: "images/boss/Terrorshroom.webp" },
    { name: "용왕철갑 제왕", image: "images/boss/EFI.webp" },
    { name: "천년 묵은 진주 기린", image: "images/boss/Pearl_Seahorse.webp" },
    { name: "골렘 군단장", image: "images/boss/Legatus_Golem.webp" },
    { name: "식탐의 숲룡 산왕", image: "images/boss/Mountain_King.webp" },
    { name: "황금불꽃의 깃룡 폭군", image: "images/boss/Goldflame.webp" },
    { name: "북풍의 왕랑, 울프의 영주", image: "images/boss/Lupus_Boreas.webp" },
    { name: "타르탈리아", image: "images/boss/Childe.webp" },
    { name: "야타용왕", image: "images/boss/Azhdaha.webp" },
    { name: "「시뇨라」", image: "images/boss/La_Signora.webp" },
    { name: "마가츠 미타게 나루카미노 미코토", image: "images/boss/Mikoto.webp" },
    { name: "「정기(正機)의 신」", image: "images/boss/Shouki_no_Kami.webp" },
    { name: "아펩의 오아시스 파수꾼", image: "images/boss/Apep.webp" },
    { name: "별을 삼킨 고래", image: "images/boss/Devouring_Narwhal.webp" },
    { name: "「아를레키노」", image: "images/boss/The_Knave.webp" },
    { name: "은둔 산예", image: "images/boss/Solitary_Suanni.webp" },
    { name: "죄 깊은 침례자", image: "images/boss/Iniquitous_Baptist.webp" },
    { name: "심해 용 도마뱀 무리", image: "images/boss/Bathysmal_Vishap_Herd.webp" },
    { name: "바람 침식 모래 벌레", image: "images/boss/Setekh_Wenut.webp" },
    { name: "유적의 뱀", image: "images/boss/Ruin_Serpent.webp" },
    { name: "영구 장치 진영", image: "images/boss/Mechanical_Array.webp" },
    { name: "수수께끼 영력 수행자", image: "images/boss/Spiritspeaker.webp" },
    { name: "침식된 근원의 불꽃 주인", image: "images/boss/Primal_Fire.webp" },
    { name: "용암룡 형상", image: "images/boss/Lava_Dragon_Statue.webp" },
    { name: "비밀근원 기계 ・ 통솔기", image: "images/boss/Overseer_Device.webp" },
    { name: "문 앞의 체스 매치", image: "images/boss/The_Game_Before_the_Gate.webp" },
    { name: "강펀치 오리", image: "images/boss/Knuckle_Duckle.webp" },
    { name: "달빛 환영 나비", image: "images/boss/Radiant_Moonfly.webp" },
    { name: "서리밤 하늘 영주", image: "images/boss/Frostnight_Herra.webp" },
    { name: "초대형 기갑 전함 ・ 기동전투 요새", image: "images/boss/Mechanized_Fortress.webp" },
    { name: "어둠의 악몽 영주", image: "images/boss/Whisperer_of_Nightmares.webp" },
    { name: "「거짓된 달의 이단아」", image: "images/boss/The_Doctor.webp" },
    { name: "달빛 바위 도마뱀붙이", image: "images/boss/Radiant_Moongecko.webp" },
    { name: "파수꾼 ・ 타락", image: "images/boss/Watcher_Fallen_Vigil.webp" },
    { name: "「이단의 성자」", image: "images/boss/Il_Dottore.webp" },
    { name: "불멸의 부산물", image: "images/boss/Immortal_Construct.webp" },
    { name: "날개 사자 키메라", image: "images/boss/Chimeric_Winged_Lion.webp" },
    { name: "방랑하는 눈의 수호자", image: "images/boss/Guardian_Blade_of_Drifting_Snow.webp" },
    { name: "고래 닻잡이", image: "images/boss/Wavebinder.webp" },
    { name: "불가사리 키메라", image: "images/boss/Chimeric_Shellspinner.webp" },
    { name: "메타트론", image: "images/boss/Metatron.webp" }
];

const drawButton = document.getElementById("draw-button");
const resultContainer = document.getElementById("result");
const bossResult = document.getElementById("boss-result");
const bossName = document.getElementById("boss-name");
const bossImage = document.getElementById("boss-image");

function renderSharedResult(result) {
    resultContainer.innerHTML = "";

    if (!result || !Array.isArray(result.characters)) {
        return;
    }
    result.characters.forEach((selected) => {
        const card = document.createElement("div");
        card.className = "character-card";
        const name = document.createElement("h2");
        name.textContent = selected.name;
        const imageWrapper = document.createElement("div");
        imageWrapper.className = "character-image-wrapper";
        if (selected.tier === "3") {
            imageWrapper.style.backgroundImage =
                "url('images/UI/background/3tier.webp')";
        } else if (selected.tier === "4") {
            imageWrapper.style.backgroundImage =
                "url('images/UI/background/4tier.webp')";
        } else if (selected.tier === "5") {
            imageWrapper.style.backgroundImage =
                "url('images/UI/background/5tier.webp')";
        }
        const img = document.createElement("img");
        img.src = selected.image;
        img.alt = selected.name;
        img.className = "character-image";
        img.loading = "lazy";
        imageWrapper.appendChild(img);
        card.appendChild(name);
        card.appendChild(imageWrapper);
        resultContainer.appendChild(card);
    });

    if (result.boss) {
        bossResult.style.display = "block";
        bossName.textContent = result.boss.name;
        bossImage.src = result.boss.image;
        bossImage.alt = result.boss.name;
    } else {
        bossResult.style.display = "none";
    }
}

onValue(
    sharedResultRef,
    (snapshot) => {
        const result = snapshot.val();
        renderSharedResult(result);
    },
    (error) => {
        console.error("Firebase 결과 불러오기 오류:", error);
    }
);


async function randomSelect() {
    drawButton.disabled = true;
    try {
        const shuffledCharacters = [...char];
        
        for (
            let i = shuffledCharacters.length - 1;
            i > 0;
            i--
        ) {
            const j = Math.floor(Math.random() * (i + 1));
            [
                shuffledCharacters[i],
                shuffledCharacters[j]
            ] = [
                shuffledCharacters[j],
                shuffledCharacters[i]
            ];
        }
        
        const selectedCharacters =
            shuffledCharacters.slice(0, 4);
        
        const bossSelected =
            bos[Math.floor(Math.random() * bos.length)];
        
        const sharedResult = {
            characters: selectedCharacters,
            boss: bossSelected,
            updatedAt: serverTimestamp()
        };
        
        await set(sharedResultRef, sharedResult);
    } catch (error) {
        console.error("추첨 저장 오류:", error);
        alert(
            "추첨 결과 저장에 실패했습니다.\nFirebase 설정을 확인해 주세요."
        );
    } finally {
        drawButton.disabled = false;
    }
}

drawButton.addEventListener("click", randomSelect);
