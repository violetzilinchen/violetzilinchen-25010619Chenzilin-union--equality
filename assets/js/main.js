// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 1. 无障碍模式切换
  const largeFontBtn = document.getElementById('large-font-btn');
  const highContrastBtn = document.getElementById('high-contrast-btn');
  
  if (largeFontBtn) {
    largeFontBtn.addEventListener('click', function() {
      document.body.classList.toggle('large-font');
      // 保存模式到本地存储
      localStorage.setItem('largeFont', document.body.classList.contains('large-font'));
    });
  }
  
  if (highContrastBtn) {
    highContrastBtn.addEventListener('click', function() {
      document.body.classList.toggle('high-contrast');
      localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
    });
  }

  // 2. 恢复本地存储的模式
  if (localStorage.getItem('largeFont') === 'true') {
    document.body.classList.add('large-font');
  }
  if (localStorage.getItem('highContrast') === 'true') {
    document.body.classList.add('high-contrast');
  }

  // 3. 语音导航（简化版，模拟Voiceflow效果）
  const voiceNavBtn = document.getElementById('voice-nav-btn');
  if (voiceNavBtn) {
    voiceNavBtn.addEventListener('click', function() {
      // 检查浏览器是否支持语音合成
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance();
        utterance.text = 'Welcome to the Smart Union Voice Navigation. Click the "Apply for Assistance" button on the left side of the homepage to quickly apply for hardship subsidies';
        // utterance.text = '欢迎使用智慧工会语音导航，点击首页左侧的申领补助按钮，可快速申请困难补助';
        utterance.lang = 'zh-CN';
        utterance.rate = 0.9; // 语速放慢，适配中老年
        window.speechSynthesis.speak(utterance);
      } else {
        alert('Your browser does not support voice navigation. Please change your browser and try again');
      }
    });
  }

  // 4. 表单提交通用逻辑
  const submitForms = document.querySelectorAll('.submit-form');
  submitForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      // 模拟提交成功
      const submitBtn = this.querySelector('[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting ..';
      submitBtn.disabled = true;

      setTimeout(() => {
        alert('Submission successful! We will process your application as soon as possible and notify you of the results via SMS');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        this.reset();
      }, 1500);
    });
  });

  // 5. 用户类型切换（正式工/外包工）
  const laborTypeSelect = document.getElementById('labor-type');
  if (laborTypeSelect) {
    laborTypeSelect.addEventListener('change', function() {
      const simplifiedForm = document.querySelector('.form-simplified');
      const fullForm = document.querySelector('.form-full');
      
      if (this.value === 'outsourcing') {
        // 外包工：显示简化表单，隐藏完整表单
        if (simplifiedForm) simplifiedForm.style.display = 'block';
        if (fullForm) fullForm.style.display = 'none';
      } else {
        // 正式工：显示完整表单
        if (simplifiedForm) simplifiedForm.style.display = 'none';
        if (fullForm) fullForm.style.display = 'block';
      }
    });
  }
});