document.addEventListener('DOMContentLoaded', () => {
  const selector = document.getElementById('moneyType');
  const salaryInput = document.getElementById('salary');
  const dailyInput = document.getElementById('dailyMoney');
  const saveBtn = document.getElementById('saveBtn');
  const dailySaveBtn = document.getElementById('dailySaveBtn');

  // 스토리지 데이터 복구
  chrome.storage.local.get(['moneyType', 'monthlySalary', 'dailyMoney'], (result) => {
    if (result.moneyType) {
      selector.value = result.moneyType;
      applySectionVisibility(result.moneyType);
    }
    if (result.monthlySalary) salaryInput.value = result.monthlySalary;
    if (result.dailyMoney) dailyInput.value = result.dailyMoney;
  });

  // 타입 변경 이벤트
  selector.addEventListener('change', () => {
    const type = selector.value;
    chrome.storage.local.set({ moneyType: type });
    applySectionVisibility(type);
  });

  // 월급 저장 버튼
  saveBtn.addEventListener('click', () => {
    saveData('Month', salaryInput.value, 209, 'status');
  });

  // 용돈 저장 버튼
  dailySaveBtn.addEventListener('click', () => {
    saveData('Daily', dailyInput.value, 30, 'dailyStatus');
  });

  function saveData(type, amountStr, divisor, statusId) {
    const amount = parseInt(amountStr, 10);
    if (isNaN(amount) || amount <= 0) {
      alert('올바른 금액을 입력해주세요.');
      return;
    }

    const hourlyWage = Math.round(amount / divisor);
    const data = { 
      moneyType: type,
      hourlyWage: hourlyWage 
    };
    
    // 타입별 원금 저장
    if (type === 'Month') data.monthlySalary = amount;
    else data.dailyMoney = amount;

    chrome.storage.local.set(data, () => {
      const statusText = document.getElementById(statusId);
      statusText.style.display = 'block';
      setTimeout(() => { statusText.style.display = 'none'; }, 2000);
    });
  }
});

function applySectionVisibility(type) {
  document.getElementById('section-month').style.display = type === 'Month' ? 'block' : 'none';
  document.getElementById('section-daily').style.display = type === 'Daily' ? 'block' : 'none';
}