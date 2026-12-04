/* GNORD searchable international calling-code selector.
 * Country and calling-code facts cross-checked with the MIT-licensed
 * intl-tel-input country-data list (jackocnr/intl-tel-input).
 * No third-party script requests are made by this control.
 */
(function () {
    'use strict';
    const regions = [["Afghanistan","93","af"],["Åland Islands","358","ax"],["Albania","355","al"],["Algeria","213","dz"],["American Samoa","1","as"],["Andorra","376","ad"],["Angola","244","ao"],["Anguilla","1","ai"],["Antigua and Barbuda","1","ag"],["Argentina","54","ar"],["Armenia","374","am"],["Aruba","297","aw"],["Ascension Island","247","ac"],["Australia","61","au"],["Austria","43","at"],["Azerbaijan","994","az"],["Bahamas","1","bs"],["Bahrain","973","bh"],["Bangladesh","880","bd"],["Barbados","1","bb"],["Belarus","375","by"],["Belgium","32","be"],["Belize","501","bz"],["Benin","229","bj"],["Bermuda","1","bm"],["Bhutan","975","bt"],["Bolivia","591","bo"],["Bosnia and Herzegovina","387","ba"],["Botswana","267","bw"],["Brazil","55","br"],["British Indian Ocean Territory","246","io"],["British Virgin Islands","1","vg"],["Brunei","673","bn"],["Bulgaria","359","bg"],["Burkina Faso","226","bf"],["Burundi","257","bi"],["Cambodia","855","kh"],["Cameroon","237","cm"],["Canada","1","ca"],["Cape Verde","238","cv"],["Caribbean Netherlands","599","bq"],["Cayman Islands","1","ky"],["Central African Republic","236","cf"],["Chad","235","td"],["Chile","56","cl"],["China","86","cn"],["Christmas Island","61","cx"],["Cocos (Keeling) Islands","61","cc"],["Colombia","57","co"],["Comoros","269","km"],["Congo (Brazzaville)","242","cg"],["Congo (Kinshasa)","243","cd"],["Cook Islands","682","ck"],["Costa Rica","506","cr"],["Côte d'Ivoire","225","ci"],["Croatia","385","hr"],["Cuba","53","cu"],["Curaçao","599","cw"],["Cyprus","357","cy"],["Czech Republic","420","cz"],["Denmark","45","dk"],["Djibouti","253","dj"],["Dominica","1","dm"],["Dominican Republic","1","do"],["Ecuador","593","ec"],["Egypt","20","eg"],["El Salvador","503","sv"],["Equatorial Guinea","240","gq"],["Eritrea","291","er"],["Estonia","372","ee"],["Eswatini","268","sz"],["Ethiopia","251","et"],["Falkland Islands (Malvinas)","500","fk"],["Faroe Islands","298","fo"],["Fiji","679","fj"],["Finland","358","fi"],["France","33","fr"],["French Guiana","594","gf"],["French Polynesia","689","pf"],["Gabon","241","ga"],["Gambia","220","gm"],["Georgia","995","ge"],["Germany","49","de"],["Ghana","233","gh"],["Gibraltar","350","gi"],["Greece","30","gr"],["Greenland","299","gl"],["Grenada","1","gd"],["Guadeloupe","590","gp"],["Guam","1","gu"],["Guatemala","502","gt"],["Guernsey","44","gg"],["Guinea","224","gn"],["Guinea-Bissau","245","gw"],["Guyana","592","gy"],["Haiti","509","ht"],["Honduras","504","hn"],["Hong Kong SAR China","852","hk"],["Hungary","36","hu"],["Iceland","354","is"],["India","91","in"],["Indonesia","62","id"],["Iran","98","ir"],["Iraq","964","iq"],["Ireland","353","ie"],["Isle of Man","44","im"],["Israel","972","il"],["Italy","39","it"],["Jamaica","1","jm"],["Japan","81","jp"],["Jersey","44","je"],["Jordan","962","jo"],["Kazakhstan","7","kz"],["Kenya","254","ke"],["Kiribati","686","ki"],["Kosovo","383","xk"],["Kuwait","965","kw"],["Kyrgyzstan","996","kg"],["Laos","856","la"],["Latvia","371","lv"],["Lebanon","961","lb"],["Lesotho","266","ls"],["Liberia","231","lr"],["Libya","218","ly"],["Liechtenstein","423","li"],["Lithuania","370","lt"],["Luxembourg","352","lu"],["Macao SAR China","853","mo"],["Madagascar","261","mg"],["Malawi","265","mw"],["Malaysia","60","my"],["Maldives","960","mv"],["Mali","223","ml"],["Malta","356","mt"],["Marshall Islands","692","mh"],["Martinique","596","mq"],["Mauritania","222","mr"],["Mauritius","230","mu"],["Mayotte","262","yt"],["Mexico","52","mx"],["Micronesia","691","fm"],["Moldova","373","md"],["Monaco","377","mc"],["Mongolia","976","mn"],["Montenegro","382","me"],["Montserrat","1","ms"],["Morocco","212","ma"],["Mozambique","258","mz"],["Myanmar (Burma)","95","mm"],["Namibia","264","na"],["Nauru","674","nr"],["Nepal","977","np"],["Netherlands","31","nl"],["New Caledonia","687","nc"],["New Zealand","64","nz"],["Nicaragua","505","ni"],["Niger","227","ne"],["Nigeria","234","ng"],["Niue","683","nu"],["Norfolk Island","672","nf"],["North Korea","850","kp"],["North Macedonia","389","mk"],["Northern Mariana Islands","1","mp"],["Norway","47","no"],["Oman","968","om"],["Pakistan","92","pk"],["Palau","680","pw"],["Palestinian Territories","970","ps"],["Panama","507","pa"],["Papua New Guinea","675","pg"],["Paraguay","595","py"],["Peru","51","pe"],["Philippines","63","ph"],["Poland","48","pl"],["Portugal","351","pt"],["Puerto Rico","1","pr"],["Qatar","974","qa"],["Réunion","262","re"],["Romania","40","ro"],["Russia","7","ru"],["Rwanda","250","rw"],["Samoa","685","ws"],["San Marino","378","sm"],["São Tomé & Príncipe","239","st"],["Saudi Arabia","966","sa"],["Senegal","221","sn"],["Serbia","381","rs"],["Seychelles","248","sc"],["Sierra Leone","232","sl"],["Singapore","65","sg"],["Sint Maarten","1","sx"],["Slovakia","421","sk"],["Slovenia","386","si"],["Solomon Islands","677","sb"],["Somalia","252","so"],["South Africa","27","za"],["South Korea","82","kr"],["South Sudan","211","ss"],["Spain","34","es"],["Sri Lanka","94","lk"],["St. Barthélemy","590","bl"],["St. Helena","290","sh"],["St. Kitts & Nevis","1","kn"],["St. Lucia","1","lc"],["St. Martin","590","mf"],["St. Pierre & Miquelon","508","pm"],["St. Vincent & Grenadines","1","vc"],["Sudan","249","sd"],["Suriname","597","sr"],["Svalbard & Jan Mayen","47","sj"],["Sweden","46","se"],["Switzerland","41","ch"],["Syria","963","sy"],["Taiwan","886","tw"],["Tajikistan","992","tj"],["Tanzania","255","tz"],["Thailand","66","th"],["Timor-Leste","670","tl"],["Togo","228","tg"],["Tokelau","690","tk"],["Tonga","676","to"],["Trinidad & Tobago","1","tt"],["Tunisia","216","tn"],["Turkey","90","tr"],["Turkmenistan","993","tm"],["Turks & Caicos Islands","1","tc"],["Tuvalu","688","tv"],["U.S. Virgin Islands","1","vi"],["Uganda","256","ug"],["Ukraine","380","ua"],["United Arab Emirates","971","ae"],["United Kingdom","44","gb"],["United States","1","us"],["Uruguay","598","uy"],["Uzbekistan","998","uz"],["Vanuatu","678","vu"],["Vatican City","39","va"],["Venezuela","58","ve"],["Vietnam","84","vn"],["Wallis & Futuna","681","wf"],["Western Sahara","212","eh"],["Yemen","967","ye"],["Zambia","260","zm"],["Zimbabwe","263","zw"]];
    const aliases = {
        gb: 'uk britain england scotland wales',
        us: 'usa america united states of america',
        ae: 'uae united arab emirates dubai',
        kr: 'south korea republic of korea',
        ru: 'russian federation',
        cn: 'prc mainland china',
        hk: 'hong kong',
        tw: 'taiwan',
        mo: 'macau',
        ci: 'ivory coast'
    };
    const clean = value => String(value || '')
        .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
        .toLowerCase().trim();
    function setup() {
        const input = document.getElementById('phone-country');
        const menu = document.getElementById('phone-country-list');
        const code = document.getElementById('country-code');
        if (!input || !menu || !code) return;
        const all = regions.map(([name, dial, iso]) => ({
            name: name,
            dial: '+' + dial,
            iso: iso,
            label: name + ' (+' + dial + ')',
            searchable: clean(name + ' ' + iso + ' ' + (aliases[iso] || ''))
        })).sort((a, b) => a.name.localeCompare(b.name, 'en'));
        let visible = [];
        let active = -1;
        function close() {
            menu.hidden = true;
            input.setAttribute('aria-expanded', 'false');
            input.removeAttribute('aria-activedescendant');
            active = -1;
        }
        function select(region) {
            input.value = region.label;
            code.value = region.dial;
            input.dispatchEvent(new Event('countryselected', { bubbles: true }));
            close();
        }
        function mark(index) {
            active = index;
            Array.from(menu.children).forEach((li, i) => li.setAttribute('aria-selected', String(i === index)));
            if (index >= 0 && menu.children[index]) {
                input.setAttribute('aria-activedescendant', menu.children[index].id);
                menu.children[index].scrollIntoView({ block: 'nearest' });
            } else {
                input.removeAttribute('aria-activedescendant');
            }
        }
        function filter() {
            const query = clean(input.value);
            visible = all.filter(region => {
                return !query || region.searchable.includes(query) ||
                    region.dial.includes(query.replace(/\s+/g, '')) ||
                    clean(region.label).includes(query);
            });
            if (query) visible.sort((a, b) => {
                const aExact = clean(a.name) === query || a.dial === query ? 0 : 1;
                const bExact = clean(b.name) === query || b.dial === query ? 0 : 1;
                return aExact - bExact || a.name.localeCompare(b.name, 'en');
            });
            menu.replaceChildren();
            active = -1;
            input.removeAttribute('aria-activedescendant');
            visible.forEach((region, i) => {
                const li = document.createElement('li');
                li.id = 'phone-country-opt-' + i;
                li.setAttribute('role', 'option');
                li.setAttribute('aria-selected', 'false');
                li.textContent = region.name + '  ' + region.dial;
                li.addEventListener('pointerdown', event => event.preventDefault());
                li.addEventListener('click', () => select(region));
                menu.appendChild(li);
            });
            if (!visible.length) {
                const li = document.createElement('li');
                li.className = 'phone-country-no-results';
                li.textContent = 'No matching country. Try the name or calling code.';
                menu.appendChild(li);
            }
            menu.hidden = false;
            input.setAttribute('aria-expanded', 'true');
        }
        function resolveExact() {
            if (code.value) return;
            const query = clean(input.value);
            const matches = all.filter(r => clean(r.name) === query || clean(r.label) === query);
            if (matches.length === 1) select(matches[0]);
        }
        input.addEventListener('focus', filter);
        input.addEventListener('input', () => { code.value = ''; filter(); });
        input.addEventListener('keydown', event => {
            if (event.key === 'Escape') { close(); return; }
            if (event.key === 'Tab') { resolveExact(); close(); return; }
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                if (menu.hidden) filter();
                if (!visible.length) return;
                const next = event.key === 'ArrowDown' ? (active + 1) % visible.length :
                    (active <= 0 ? visible.length - 1 : active - 1);
                mark(next);
                return;
            }
            if (event.key === 'Enter' && !menu.hidden) {
                // Enter chooses a highlighted, exact or unique match; it never
                // accidentally submits the whole enquiry while the list is open.
                event.preventDefault();
                const query = clean(input.value);
                const exact = visible.find(r => clean(r.name) === query || clean(r.label) === query);
                const match = active >= 0 ? visible[active] : (exact || (visible.length === 1 ? visible[0] : null));
                if (match) select(match);
            }
        });
        input.addEventListener('blur', () => { resolveExact(); close(); });
        document.addEventListener('pointerdown', event => {
            if (!event.target.closest('.phone-country-combobox')) close();
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
}());
