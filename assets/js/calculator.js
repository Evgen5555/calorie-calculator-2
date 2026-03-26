(function () {
    const form = document.getElementById('calc-form');
    const resultsSection = document.getElementById('results-section');
    if (!form || !resultsSection) return;

    function parseNum(str) {
        if (typeof str !== 'string') str = String(str ?? '');
        const n = parseFloat(str.replace(',', '.').trim());
        return Number.isFinite(n) ? n : NaN;
    }

    function round0(x) {
        return Math.round(x);
    }

    function round1(x) {
        return Math.round(x * 10) / 10;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const gender = form.querySelector('input[name="gender"]:checked')?.value || 'male';
        const weight = parseNum(document.getElementById('weight').value);
        const height = parseNum(document.getElementById('height').value);
        const age = parseNum(document.getElementById('age').value);
        const activity = parseFloat(document.getElementById('activity').value);
        const goal = document.getElementById('goal').value;

        if (!Number.isFinite(weight) || weight <= 0 || weight > 400) {
            alert('Укажите вес в килограммах (например, 65.5).');
            return;
        }
        if (!Number.isFinite(height) || height < 80 || height > 250) {
            alert('Укажите рост в сантиметрах (от 80 до 250).');
            return;
        }
        if (!Number.isFinite(age) || age < 14 || age > 110) {
            alert('Укажите возраст от 14 до 110 лет.');
            return;
        }

        let bmr;
        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        const tdee = bmr * activity;

        let factor;
        if (goal === 'loss') factor = 0.8;
        else if (goal === 'gain') factor = 1.15;
        else factor = 1;

        const targetKcal = tdee * factor;

        const pRatio = 0.3;
        const fRatio = 0.3;
        const cRatio = 0.4;

        const proteinG = (targetKcal * pRatio) / 4;
        const fatG = (targetKcal * fRatio) / 9;
        const carbG = (targetKcal * cRatio) / 4;

        const waterMl = round0(weight * 33);

        const hM = height / 100;
        const bmi = weight / (hM * hM);

        document.getElementById('res-calories').textContent = round0(targetKcal).toLocaleString('ru-RU');
        document.getElementById('res-water').innerHTML =
            round0(waterMl).toLocaleString('ru-RU') + ' <span style="font-size: 16px">мл</span>';
        document.getElementById('res-protein').textContent = round0(proteinG) + 'г';
        document.getElementById('res-fat').textContent = round0(fatG) + 'г';
        document.getElementById('res-carbs').textContent = round0(carbG) + 'г';

        document.getElementById('res-bmi').textContent = round1(bmi).toLocaleString('ru-RU');

        const badge = document.getElementById('res-bmi-badge');
        badge.classList.remove('bmi-normal', 'bmi-warn', 'bmi-danger');
        if (bmi < 18.5) {
            badge.textContent = 'Недостаток';
            badge.classList.add('bmi-warn');
        } else if (bmi < 25) {
            badge.textContent = 'Норма';
            badge.classList.add('bmi-normal');
        } else if (bmi < 30) {
            badge.textContent = 'Избыток';
            badge.classList.add('bmi-warn');
        } else {
            badge.textContent = 'Ожирение';
            badge.classList.add('bmi-danger');
        }

        document.getElementById('res-bmr').textContent = round0(bmr).toLocaleString('ru-RU') + ' ккал';
        document.getElementById('res-tdee').textContent = round0(tdee).toLocaleString('ru-RU') + ' ккал';

        const wMin = 18.5 * hM * hM;
        const wMax = 24.9 * hM * hM;
        const elTarget = document.getElementById('res-weight-target');
        if (weight < wMin - 0.5) {
            elTarget.textContent =
                'При вашем росте здоровый диапазон веса примерно ' +
                round1(wMin) +
                '–' +
                round1(wMax) +
                ' кг. Сейчас масса ниже рекомендуемой — обсудите план набора с врачом при необходимости.';
        } else if (weight > wMax + 0.5) {
            elTarget.textContent =
                'При вашем росте здоровый диапазон веса примерно ' +
                round1(wMin) +
                '–' +
                round1(wMax) +
                ' кг. Цифры выше рассчитаны с учётом выбранной цели; при снижении веса двигайтесь к этому диапазону постепенно.';
        } else {
            elTarget.textContent =
                'Ваш вес в пределах типичного диапазона ИМТ для данного роста. Поддерживайте привычки и следите за самочувствием.';
        }

        resultsSection.classList.add('is-visible');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
})();
