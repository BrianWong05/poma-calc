// Regular rotation: https://bulbapedia.bulbagarden.net/wiki/Damage_Challenge
// Trainer and Pokémon IDs from PoMastersTool /data/dc/. Positions are screen left, center, right.
const ChallengeLineups = {
  fire1: {
    center: { mon: '大嘴娃', portraits: ['ch0246_00_beet', 'pm0303_00_kucheat'] },
  },
  fire3: {
    left: { mon: '大王銅象', portraits: ['ch0084_00_kenkyuin', 'pm0879_00_00_daioudou'] },
    center: { mon: '鋼鎧鴉', portraits: ['ch0244_00_hop', 'pm0823_00_00_armorga'] },
    right: { mon: '轟擂金剛猩', portraits: ['ch0086_00_campm', 'pm0812_00_00_gorirander'] },
  },
  water1: {
    center: { mon: '始祖大鳥', portraits: ['ch0089_00_n', 'pm0567_00_archeos'] },
  },
  water3: {
    left: { mon: '爆香猿', portraits: ['ch0085_00_hopef', 'pm0514_00_baokkie'] },
    center: { mon: '龐岩怪', portraits: ['ch0014_01_cheren', 'pm0526_00_gigaiath'] },
    right: { mon: '龍頭地鼠', portraits: ['ch0080_00_yamaotoko', 'pm0530_00_doryuzu'] },
  },
  electric1: {
    center: { mon: '烈箭鷹', portraits: ['ch0180_00_tierno', 'pm0755_00_robin3'] },
  },
  electric3: {
    left: { mon: '舞天鵝', portraits: ['ch0078_00_rangerf', 'pm0581_00_swanna'] },
    center: { mon: '高傲雉雞', portraits: ['ch0147_00_hugh', 'pm0521_00_kenhallow'] },
    right: { mon: '冷水猿', portraits: ['ch0074_00_tanpan', 'pm0516_00_hiyakkie'] },
  },
  grass1: {
    center: { mon: '鬃岩狼人', portraits: ['ch0289_00_nemo', 'pm0829_11_okami2noon'] },
  },
  grass3: {
    left: { mon: '河馬獸', portraits: ['ch0071_00_otona', 'pm0450_01_kabaldon'] },
    center: { mon: '浮潛鼬', portraits: ['ch0099_00_jun', 'pm0419_00_floazel'] },
    right: { mon: '海兔獸', portraits: ['ch0070_00_elitef', 'pm0423_11_tritodon'] },
  },
  ice1: {
    center: { mon: '鑽角犀獸', portraits: ['ch0021_00_green', 'pm0112_00_sidon'] },
  },
  ice3: {
    left: { mon: '頓甲', portraits: ['ch0081_00_enjif', 'pm0232_00_donfan'] },
    center: { mon: '叉字蝠', portraits: ['ch0133_00_shilver', 'pm0169_00_crobat'] },
    right: { mon: '天然鳥', portraits: ['ch0084_00_kenkyuin', 'pm0178_01_natio'] },
  },
  fighting1: {
    center: { mon: '毛毛角羊', portraits: ['ch0244_00_hop', 'pm0832_00_00_baiwooluu'] },
  },
  fighting3: {
    left: { mon: '怪顎龍', portraits: ['ch0086_00_campm', 'pm0738_00_tyranno2'] },
    center: { mon: '鐵螯龍蝦', portraits: ['ch0180_00_tierno', 'pm0342_00_shizariger'] },
    right: { mon: '火炎獅', portraits: ['ch0083_00_badgirl', 'pm0705_01_lion2'] },
  },
  poison1: {
    center: { mon: '長毛巨魔', portraits: ['ch0245_00_mary', 'pm0861_00_00_ohlonge'] },
  },
  poison3: {
    left: { mon: '白蓬蓬', portraits: ['ch0077_00_daisukim', 'pm0830_00_00_watashiraga'] },
    center: { mon: '烈焰馬', portraits: ['ch0246_00_beet', 'pm0078_00_31_dgallop'] },
    right: { mon: '布莉姆溫', portraits: ['ch0076_00_collector', 'pm0858_00_00_brimuon'] },
  },
  ground1: {
    center: { mon: '麻麻鰻魚王', portraits: ['ch0147_00_hugh', 'pm0604_00_shibirudon'] },
  },
  ground3: {
    left: { mon: '巨炭山', portraits: ['ch0080_00_yamaotoko', 'pm0839_00_00_sekitanzan'] },
    center: { mon: '啪嚓海膽', portraits: ['ch0244_00_hop', 'pm0871_00_00_bachinuni'] },
    right: { mon: '鋁鋼龍', portraits: ['ch0069_00_elitem', 'pm0884_00_00_duraludon'] },
  },
  flying1: {
    center: { mon: '羅絲雷朵', portraits: ['ch0099_00_jun', 'pm0407_00_roserade'] },
  },
  flying3: {
    left: { mon: '花椰猿', portraits: ['ch0079_00_miniskirt', 'pm0512_00_yanakkie'] },
    center: { mon: '師父鼬', portraits: ['ch0102_00_bell', 'pm0620_00_kojondo'] },
    right: { mon: '修建老匠', portraits: ['ch0073_00_karate', 'pm0534_00_roubushin'] },
  },
  psychic1: {
    center: { mon: '叉字蝠', portraits: ['ch0119_00_gladion', 'pm0169_00_crobat'] },
  },
  psychic3: {
    left: { mon: '土王', portraits: ['ch0078_00_rangerf', 'pm0980_00_51_dooh'] },
    center: { mon: '巴布土撥', portraits: ['ch0289_00_nemo', 'pm0923_00_00_parmot'] },
    right: { mon: '晶光花', portraits: ['ch0071_00_otona', 'pm0970_00_00_kiraflor'] },
  },
  bug1: {
    center: { mon: '酷豹', portraits: ['ch0014_01_cheren', 'pm0510_00_lepardas'] },
  },
  bug3: {
    left: { mon: '酷豹', portraits: ['ch0076_00_collector', 'pm0510_00_lepardas'] },
    center: { mon: '索羅亞克', portraits: ['ch0089_00_n', 'pm0571_00_zoroark'] },
    right: { mon: '人造細胞卵', portraits: ['ch0070_00_elitef', 'pm0579_00_lanculus'] },
  },
  rock1: {
    center: { mon: '姆克鷹', portraits: ['ch0099_00_jun', 'pm0398_00_mukuhawk'] },
  },
  rock3: {
    left: { mon: '蝶結萌虻', portraits: ['ch0081_00_enjif', 'pm0835_00_abu2'] },
    center: { mon: '瑪狃拉', portraits: ['ch0119_00_gladion', 'pm0461_00_manyula'] },
    right: { mon: '滴蛛霸', portraits: ['ch0085_00_hopef', 'pm0851_00_mizugumo2'] },
  },
  ghost1: {
    center: { mon: '耿鬼', portraits: ['ch0133_00_shilver', 'pm0094_00_gangar'] },
  },
  ghost3: {
    left: { mon: '狙射樹梟', portraits: ['ch0074_00_tanpan', 'pm0843_00_fukurou3'] },
    center: { mon: '雷丘', portraits: ['ch0098_00_hau', 'pm0026_61_araichu'] },
    right: { mon: '噬沙堡爺', portraits: ['ch0079_00_miniskirt', 'pm0823_00_sunaba2'] },
  },
  dragon1: {
    center: { mon: '黏美龍', portraits: ['ch0139_00_sana', 'pm0765_00_dragon3'] },
  },
  dragon3: {
    left: { mon: '暴飛龍', portraits: ['ch0082_00_kowai', 'pm0373_00_bohmander'] },
    center: { mon: '七夕青鳥', portraits: ['ch0128_00_mitsuru', 'pm0334_00_tyltalis'] },
    right: { mon: '沙漠蜻蜓', portraits: ['ch0077_00_daisukim', 'pm0330_00_flygon'] },
  },
  dark1: {
    center: { mon: '水晶燈火靈', portraits: ['ch0102_00_bell', 'pm0609_00_chandela'] },
  },
  dark3: {
    left: { mon: '呆殼獸', portraits: ['ch0071_00_otona', 'pm0080_00_yadoran'] },
    center: { mon: '胡地', portraits: ['ch0021_00_green', 'pm0065_00_foodin'] },
    right: { mon: '耿鬼', portraits: ['ch0083_00_badgirl', 'pm0094_00_gangar'] },
  },
  steel1: {
    center: { mon: '好勝毛蟹', portraits: ['ch0098_00_hau', 'pm0860_00_yashigani2'] },
  },
  steel3: {
    left: { mon: '冰雪巨龍', portraits: ['ch0080_00_yamaotoko', 'pm0740_00_aurora2'] },
    center: { mon: '仙子伊布', portraits: ['ch0139_00_sana', 'pm0767_00_ninnfi'] },
    right: { mon: '冰岩怪', portraits: ['ch0086_00_campm', 'pm0751_00_ice3'] },
  },
  fairy1: {
    center: { mon: '艾路雷朵', portraits: ['ch0128_00_mitsuru', 'pm0475_00_erureido'] },
  },
  fairy3: {
    left: { mon: '多龍巴魯托', portraits: ['ch0069_00_elitem', 'pm0887_00_00_dorapult'] },
    center: { mon: '頭巾混混', portraits: ['ch0245_00_mary', 'pm0560_00_zuruzukin'] },
    right: { mon: '堵攔熊', portraits: ['ch0082_00_kowai', 'pm0862_00_31_tachifusaguma'] },
  },
};
if (typeof module !== 'undefined' && module.exports) module.exports = ChallengeLineups;
