class I18n {
  constructor() {
    // 默认语言（优先读取本地存储）
    this.currentLang = localStorage.getItem('currentLang') || 'zh-CN';
    // 初始化语言包（确保全局变量已加载）
    this.langPackages = {
      'zh-CN': window.langZhCN || {},
      'en-US': window.langEnUS || {}
    };
    // 初始化语言切换事件
    this.initLanguageSwitch();
    // 立即翻译页面
    this.translatePage();
  }

  // 获取翻译文本（核心方法）
  t(key, replacements = {}) {
    // 优先取当前语言，无则返回原键
    let text = this.langPackages[this.currentLang][key] || key;
    // 替换变量（如 {type}、{city}）
    Object.keys(replacements).forEach(replaceKey => {
      text = text.replace(`{${replaceKey}}`, replacements[replaceKey]);
    });
    return text;
  }

  // 切换语言
  switchLang(lang) {
    if (this.langPackages[lang]) {
      this.currentLang = lang;
      localStorage.setItem('currentLang', lang);
      this.translatePage();
      this.updateVoiceLang();
    }
  }

  // 初始化语言切换按钮
  initLanguageSwitch() {
    const langSelect = document.getElementById('language-select');
    if (langSelect) {
      // 设置当前选中项
      langSelect.value = this.currentLang;
      // 绑定切换事件
      langSelect.addEventListener('change', (e) => {
        this.switchLang(e.target.value);
      });
    }
  }

  // 翻译整个页面
  translatePage() {
    // 翻译所有带data-i18n属性的元素
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const replaceStr = el.getAttribute('data-i18n-replace');
      const replacements = replaceStr ? JSON.parse(replaceStr) : {};
      const translatedText = this.t(key, replacements);

      // 按元素类型处理
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        // 输入框：优先替换placeholder，无则替换value
        if (el.hasAttribute('placeholder')) {
          el.placeholder = translatedText;
        } else {
          el.value = translatedText;
        }
      } else if (el.tagName === 'IMG') {
        // 图片：替换alt属性
        el.alt = translatedText;
      } else if (el.tagName === 'OPTION') {
        // 下拉选项：替换文本
        el.textContent = translatedText;
      } else {
        // 普通元素：替换文本内容
        el.textContent = translatedText;
      }
    });

    // 翻译图表（Chart.js）
    this.translateCharts();
  }

  // 翻译图表
  translateCharts() {
    const ctx = document.getElementById('successRateChart');
    if (ctx && window.Chart) {
      const chart = Chart.getChart(ctx);
      if (chart) {
        chart.options.plugins.title.text = this.t('home.success-rate-title');
        chart.options.scales.y.title.text = this.t('home.success-rate-y');
        chart.data.datasets[0].label = this.t('home.success-rate-chart');
        chart.data.labels = [
          this.t('home.formal-worker'),
          this.t('home.outsourcing-worker'),
          this.t('home.elderly-worker'),
          this.t('home.mobile-worker')
        ];
        chart.update();
      }
    }
  }

  // 更新语音导航语言
  updateVoiceLang() {
    const voiceNavBtns = document.querySelectorAll('[id^="voice-nav-btn"]');
    voiceNavBtns.forEach(btn => {
      btn.onclick = () => {
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance();
          utterance.text = this.t('voice.nav-guide');
          utterance.lang = this.currentLang;
          utterance.rate = 0.9;
          window.speechSynthesis.speak(utterance);
        } else {
          alert(this.t('alert.voice-not-supported'));
        }
      };
    });
  }
}

// 全局暴露i18n实例
window.I18n = I18n;