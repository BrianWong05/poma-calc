'use strict';

window.PairPicker = (() => {
  // Base-rarity portraits from https://pomasters.github.io/SyncPairsTracker/icons/
  const pairIcons = {
    10123800000: 'Selene_0793_5',
    10317000000: 'Arven_0943_5',
    10327000000: 'Giacomo_0983_5',
    10318000000: 'Clavell_0914_5',
    10109100000: 'Emmet_0604_5',
    10330000000: 'Eri_0979_5',
    10187000000: 'Sina_0471_5',
    10188000000: 'Dexio_0196_5',
    10248000000: 'Milo_0830_5',
    10320000000: 'Mela_0936_5',
    10329000000: 'Ortega_0927_5',
    10294000000: 'Grusha_0975_5',
    10279000000: 'Chase_0025_5',
    10202000000: 'Dahlia_0272_5',
    10297000000: 'Volo_0175_5',
    10298000000: 'Jacq_0981_5',
    10303000000: 'Poppy_0959_5',
    10304000000: 'Larry_0982_5',
    10252000000: 'Kabu_0851_5',
    10272000000: 'Klara_0080_5',
    10273000000: 'Avery_0199_5',
    10199000000: 'Greta_0286_5',
    10122800000: 'Elio_0805_5',
    10247800000: 'Leon_0887_5',
    10289000000: 'Nemona_0923_5',
    10064010000: 'Paulo_0745_5',
    10105010000: 'Tina_0136_4',
    10134000000: 'Palmer_0486_5',
    10203000000: 'Argenta_0227_5',
    10291000000: 'Akari_0503_5',
    10011100000: 'Roxie_0849_5',
    10256100000: 'Piers_0849_5',
    10293000000: 'Penny_0700_5',
    10269000000: 'Elaine_0133_5',
    10296000000: 'Iono_0939_5',
    10158100000: 'Diantha_0719_5',
    10196100000: 'Lysandre_0721_5',
    10178000000: 'Anabel_0143_5',
    10220000000: 'Emma_0169_5',
    10098100000: 'Hau_0785_5',
    10034100000: 'Mina_0788_5',
    10007100000: 'Acerola_0787_5',
    10160100000: 'Lana_0786_5',
    10216000000: 'Eusine_0245_5',
    10133100000: 'Silver_0215_5',
    10262000000: 'Rose_0879_5',
    10263000000: 'Oleana_0569_5',
    10126500000: 'May_0380_5',
    10016500000: 'Skyla_0641_5',
    10257400000: 'Raihan_0330_5',
    10148100000: 'Morty_0250_5',
    10140100000: 'Giovanni_0034_5',
    10246000000: 'Bede_0858_5',
    10243800000: 'Gloria_0892_5',
    10012100000: 'Korrina_0802_5',
    10126100000: 'May_0257_5',
    10019100000: 'Brendan_0381_5',
    10242000000: 'Victor_0812_5',
    10004100000: 'Hilda_0494_5',
    10257000000: 'Raihan_0884_5',
    10108000000: 'Ingo_0530_5',
    10109000000: 'Emmet_0567_5',
    10067010000: 'Rachel_0197_4',
    10068010000: 'Sawyer_0430_4',
    10247100000: 'Leon_0890_5',
    10000800000: 'Red_0143_5',
    10021800000: 'Blue_0142_5',
    10106800000: 'Elesa_0587_5',
    10162000000: 'Lucas_0483_5',
    10194100000: 'Cyrus_0491_5',
    10116100000: 'Dawn_0488_5',
    10111000000: 'Lance_0149_5',
    10091000000: 'Cynthia_0445_5',
    10090000000: 'Steven_0376_5',
    10091010000: 'Cynthia_0784_5',
    10021010000: 'Blue_0009_5',
    10017100000: 'Leaf_0003_5',
    10132000000: 'Alder_0637_5',
    10089000000: 'N_0644_5',
    10196000000: 'Lysandre_0717_5',
    10245000000: 'Marnie_0877_5',
    10092800000: 'Iris_0635_5',
    10158000000: 'Diantha_0282_5',
    10264000000: 'Ash_0025_5',
    10284000000: 'Adaman_0470_5',
    10285000000: 'Irida_0471_5',
    10295000000: 'Geeta_0970_5',
    10247000000: 'Leon_0006_5',
    10287000000: 'Juliana_1007_5',
    10286000000: 'Florian_1008_5',
    10357000000: 'Kieran_1019_5',
    10192000000: 'Maxie_0383_5',
    10193000000: 'Archie_0382_5',
    10118500000: 'Lillie_0792_5',
    10089400000: 'N_0643_5',
    10090500000: 'Steven_0384_5',
    10112100000: 'Ethan_0249_5',
    10002100000: 'Lyra_0251_5',
    10018100000: 'Kris_0245_5',
    10091200000: 'Cynthia_0487_5',
    10091100000: 'Cynthia_0448_5',
    10000100000: 'Red_0025_5',
    10119100000: 'Gladion_0801_5',
    10289100000: 'Nemona_0985_5',
    10066100000: 'Lear_1000_5',
    10140110000: 'Giovanni_0799_5',
    10130900000: 'Serena_0658_5',
    10003900000: 'Calem_0658_5',
    10245900000: 'Marnie_0146_5',
    10244900000: 'Hop_0145_5',
    10246900000: 'Bede_0144_5',
    10000900000: 'Red_0144_5',
    10017900000: 'Leaf_0146_5',
    10100900000: 'Nate_0612_5',
    10101900000: 'Rosa_0648_5',
    10014900000: 'Cheren_0641_5',
    10102900000: 'Bianca_0640_5',
    10136000003: 'Sycamore_0004_5',
    10123000003: 'Selene_0745_5',
    10242410000: 'Victor_0892_5',
    10002410001: 'Lyra_0183_5',
    10201000000: 'Brandon_0144_5',
    10091000003: 'Cynthia_0471_5',
    10225000000: 'Mars_0432_5',
    10226000000: 'Jupiter_0435_5',
    10227000000: 'Saturn_0454_5',
    10221000000: 'Tabitha_0323_5',
    10223000000: 'Matt_0319_5',
    10224000000: 'Shelly_0319_5',
    10250800000: 'Bea_0068_5',
    10012900000: 'Korrina_0448_2_5',
    10242410001: 'Victor_0892_2_5',
    10290000000: 'Rei_0724_5',
    10243410000: 'Gloria_0815_2_5',
    10346000000: 'Dendra_0308_5',
    10365000000: 'Red_0025_2_5',
    10021400000: 'Blue_0149_5',
    10002900000: 'Lyra_0244_5',
    10020900000: 'Hilbert_0646_5',
    10004900000: 'Hilda_1010_5',
    10003100000: 'Calem_0655_5',
    10112910000: 'Ethan_0243_5',
    10000400000: 'Red_0006_2_5',
    10116900000: 'Dawn_0484_5',
    10130410000: 'Serena_0658_2_5',
    10245800000: 'Marnie_0861_2_5',
    10120110000: 'Lusamine_0793_5',
    10162900000: 'Lucas_0483_2_5',
    10285410000: 'Irida_0157_5',
    10359000000: 'Volo_0487_5',
    10287400000: 'Juliana_1024_5',
    10286400000: 'Florian_1017_5',
    10356100000: 'Carmine_1025_5',
    10357100000: 'Kieran_0162_5',
    10015900000: 'Brock_0095_2_5',
    10110900000: 'Misty_0121_2_5',
    10098900000: 'Hau_0026_2_5',
    10021910000: 'Blue_0018_2_5',
    10112900000: 'Ethan_0249_2_5',
    10111900000: 'Lance_0149_2_5',
    10091900000: 'Cynthia_0445_2_5',
    10090900000: 'Steven_0376_2_5',
    10114900000: 'Sabrina_0065_2_5',
    10133910000: 'Silver_0250_2_5',
    10119900000: 'Gladion_0773_2_5',
    10132900000: 'Alder_0637_2_5',
    10089900000: 'N_0571_2_5',
    10247900000: 'Leon_0006_2_5',
    10158900000: 'Diantha_0282_2_5',
    10295900000: 'Geeta_0970_2_5',
    10360000000: 'Drayton_1018_5',
    10020000001: 'Hilbert_0642_5',
    10122900000: 'Elio_0800_5',
    10123900000: 'Selene_0800_5',
    10017000003: 'Leaf_0015_5',
    10315000000: 'Sabi_0464_5',
    10302000002: 'Rika_0984_5',
    10089000003: 'N_0645_5',
    10303000001: 'Poppy_0990_5',
    10019000002: 'Brendan_0373_5',
    10195100000: 'Ghetsis_1002_5',
    10196110000: 'Lysandre_1004_5',
    10293400000: 'Penny_0991_5',
    10368000000: 'Paxton_0500_5',
    10019900000: 'Brendan_0383_5',
    10133900000: 'Silver_0248_5',
    10338000000: 'Perrin_0058_5',
    10108100000: 'Ingo_0609_5',
    10020100000: 'Hilbert_0649_5',
    10000000000: 'Red_0006_5',
    10243000000: 'Gloria_0888_5',
    10066010000: 'Lear_0720_5',
    10090100000: 'Steven_0386_5',
    10128100000: 'Wally_0282_5',
    10089100000: 'N_0646_5',
    10243810000: 'Gloria_0815_5',
    10302000000: 'Rika_0980_5',
    10328000000: 'Atticus_0966_5',
    10352000000: 'Lacey_0210_5',
    10106110000: 'Elesa_0642_5',
    10212000000: 'Benga_0637_5',
    10246100000: 'Bede_1006_5',
    10356000000: 'Carmine_1013_5',
    10000800001: 'Red_0003_5',
    10021800001: 'Blue_0006_5',
    10017000002: 'Leaf_0009_5',
    10162000002: 'Lucas_0389_5',
    10116000002: 'Dawn_0395_5',
    10099000003: 'Barry_0392_5',
    10122000002: 'Elio_0724_5',
    10098000002: 'Hau_0727_5',
    10123000002: 'Selene_0730_5',
    10111000004: 'Lance_0142_5',
    10194000001: 'Cyrus_0461_5',
    10142000000: 'Ariana_0024_5',
    10118420000: 'Lillie_0730_5',
    10091400000: 'Cynthia_0350_5',
    10352400000: 'Lacey_0547_5',
    10160400000: 'Lana_0977_5',
    10302400000: 'Rika_0195_5',
    10284410000: 'Adaman_0700_5',
    10193400000: 'Archie_1001_5',
    10192400000: 'Maxie_1003_5',
    10312000000: 'Arezu_0549_5',
    10312400000: 'Arezu_0902_5',
    10311000000: 'Mai_0446_5',
    10336000000: 'Miriam_0748_5',
    10337000000: 'Brassius_0185_5',
    10335000000: 'Hassel_0998_5',
    10246800000: 'Bede_0078_5',
    10348000000: 'Raifort_0094_5',
    10367000000: 'Urbain_0154_5',
    10112000002: 'Ethan_0130_5',
    10286800000: 'Florian_0469_5',
    10356800000: 'Carmine_0262_5',
    10304410000: 'Larry_0775_5',
    10029400000: 'Flannery_0219_5',
    10021900001: 'Blue_0145_5',
    10296100000: 'Iono_1021_5',
    10366000000: 'Harmony_0160_5',
    10291400000: 'Akari_0490_5',
    10126900000: 'May_0382_5',
    10282100000: 'Ball_Guy_0101_5',
  };
  const pairIcon = (h, pair) => pairIcons[pair?.id]
    ? h('img', { src: `data/pokemon/${pairIcons[pair.id]}.png`, alt: '' })
    : null;

  // 體系圖示來自 https://pomatools.site/assets/images/icon_role_*.png；物理／特殊攻擊型共用同一個
  const roleKey = role => role.replace(/^strike[PS]$/, 'strike');
  const tag = (h, folder, file, name) => h('img', { src: `data/${folder}/${file}.png`, alt: name, title: name });
  const roleIcon = (h, role, name) => tag(h, 'roles', roleKey(role), name);
  const exRoleIcon = (h, role, name) => tag(h, 'ex-roles', roleKey(role), `EX 體系：${name}`);
  // 拍組分類（PAIR.category），名稱和順序照 PoMaTools 的「拍組分類」篩選
  const CATEGORY_ZH = { regular: '普池', pokefair: '群星', seasonal: '季節', special: '特別服裝', variety: '繁星', mix: '繽紛',
    pokefairEx: 'EX群星', gym: '道館', bpMaster: 'BP大師', masterEx: 'EX大師', academy: '學院', arcsuit: '阿爾', master: '大師' };

  function pairPicker(h, { fk, position, team, slot, pairs, types, roles, onSelect }) {
    const selected = pairs[team[slot]?.pairId];
    const titleId = `pair-title-${slot}`;
    const dialog = h('dialog', { class: 'pair-dialog', 'aria-labelledby': titleId });
    let pressedBackdrop = false;
    dialog.addEventListener('pointerdown', event => {
      pressedBackdrop = isBackdrop(event);
    });
    dialog.addEventListener('click', event => {
      if (pressedBackdrop && isBackdrop(event)) dialog.close();
      pressedBackdrop = false;
    });
    const trigger = h('button', {
      type: 'button', class: 'inp pair-trigger', 'data-fk': fk, 'aria-haspopup': 'dialog',
      'aria-label': `${position}的拍組：${selected?.name || '空位'}`,
      onclick: open,
    }, pairIcon(h, selected), h('span', null, selected?.name || '選擇拍組'));
    return h('div', { class: 'sel' }, trigger, dialog);

    function isBackdrop(event) {
      if (event.target !== dialog) return false;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      const { clientX, clientY } = event;
      return clientX < left || clientX >= right || clientY < top || clientY >= bottom;
    }

    function open() {
      const taken = new Set(team.flatMap((member, i) => member && i !== slot ? [String(member.pairId)] : []));
      const choose = id => {
        dialog.close();
        if (String(selected?.id ?? '') === String(id)) return;
        onSelect(String(id));
      };
      const cards = Object.values(pairs).sort((a, b) =>
        (b.releaseDate ?? '').localeCompare(a.releaseDate ?? '') || a.name.localeCompare(b.name, 'zh-Hant')
      ).map(pair => {
        const [trainer, pokemon = pair.mon] = pair.name.split('＆');
        const used = taken.has(String(pair.id));
        const active = pair.id === selected?.id;
        const type = types[pair.type];
        const role = roles[pair.role];
        const state = used ? '已在隊伍中' : active ? '已選擇' : null;
        const button = h('button', { type: 'button', class: 'pair-option', disabled: used, 'aria-pressed': String(active),
          onclick: () => choose(pair.id) }, pairIcon(h, pair), h('strong', null, trainer), h('small', null, pokemon),
          h('span', { class: 'pair-tags' }, tag(h, 'types', pair.type, type), roleIcon(h, pair.role, role),
            pair.exRole ? h('span', { class: 'pair-ex' }, 'EX', exRoleIcon(h, pair.exRole, roles[pair.exRole])) : null),
          state ? h('small', null, state) : null);
        return { button, pair, terms: [trainer, pokemon, type, role].join(' ').normalize('NFKC').toLowerCase() };
      });
      // 篩選：同一列內多選為「或」，屬性、體系與分類之間為「且」；沒有拍組的選項停用
      // 體系不分物理／特殊：攻擊型（物理）和攻擊型（特殊）合併成「攻擊型」
      const facet = { type: pair => pair.type, role: pair => roleKey(pair.role), category: pair => pair.category };
      const picked = { type: new Set(), role: new Set(), category: new Set() };
      const chips = (label, key, values, text) => h('div', { class: key === 'category' ? 'pair-filter pair-filter-text' : 'pair-filter', role: 'group', 'aria-label': `依${label}篩選` },
        h('span', null, label),
        values.map(value => {
          const chip = h('button', { type: 'button', class: 'pair-chip', 'aria-pressed': 'false', title: text(value), 'aria-label': text(value),
            disabled: !cards.some(card => facet[key](card.pair) === value), onclick: () => {
            const on = !picked[key].delete(value);
            if (on) picked[key].add(value);
            chip.setAttribute('aria-pressed', String(on));
            filter();
          } }, key === 'category' ? text(value) : h('img', { src: `data/${key}s/${value}.png`, alt: '' }));
          return chip;
        }));
      const status = h('p', { role: 'status' });
      const grid = h('div', { class: 'pair-grid' }, cards.map(card => card.button));
      const search = h('input', { type: 'search', class: 'pair-search', autofocus: true,
        placeholder: '搜尋訓練家、寶可夢、屬性或體系', 'aria-label': '搜尋拍組', oninput: filter });
      dialog.replaceChildren(
        h('header', { class: 'pair-head' }, h('h2', { id: titleId }, `選擇拍組（${position}）`),
          h('button', { type: 'button', class: 'btn', onclick: () => dialog.close() }, '關閉')),
        h('div', { class: 'pair-body' }, search, chips('屬性', 'type', Object.keys(types), type => types[type]),
          chips('體系', 'role', [...new Set(Object.keys(roles).map(roleKey))], role => role === 'strike' ? '攻擊型' : roles[role]),
          chips('分類', 'category', Object.keys(CATEGORY_ZH), category => CATEGORY_ZH[category]),
          grid,
          h('div', { class: 'pair-foot' }, status, h('button', { type: 'button', class: 'btn',
            'aria-pressed': String(!selected), onclick: () => choose('') }, '設為空位'))));
      filter();
      dialog.showModal();

      function filter() {
        const query = search.value.trim().normalize('NFKC').toLowerCase();
        let matches = 0;
        for (const { button, pair, terms } of cards) {
          button.hidden = !terms.includes(query)
            || (picked.type.size > 0 && !picked.type.has(facet.type(pair)))
            || (picked.role.size > 0 && !picked.role.has(facet.role(pair)))
            || (picked.category.size > 0 && !picked.category.has(facet.category(pair)));
          if (!button.hidden) matches++;
        }
        status.textContent = matches ? `${matches} 個拍組` : '找不到符合的拍組';
        grid.scrollTop = 0;
      }
    }
  }

  return { create: pairPicker, icon: pairIcon, roleIcon, exRoleIcon };
})();
