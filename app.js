/*
 * BillCraft Tools — 무료 셀러 마진 계산기 + 링크 활성화
 * 외부 요청·추적 없음. 모든 입력값은 이 브라우저 안에서만 계산됩니다.
 */
(function () {
  'use strict';

  var PRESETS = {
    smartstore: { feeRate: 6, feeFixed: 0 },
    coupang: { feeRate: 11, feeFixed: 0 },
    gumroad: { feeRate: 10, feeFixed: 700 },
    payhip: { feeRate: 9.4, feeFixed: 450 },
    custom: null
  };

  function $(id) { return document.getElementById(id); }
  function won(n) {
    if (n === null || !isFinite(n)) return '-';
    var neg = n < 0;
    var s = Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s + '원';
  }

  function calc(input) {
    var price = Number(input.price) || 0;
    var cost = Number(input.cost) || 0;
    var extra = Number(input.extra) || 0;
    var feeRate = (Number(input.feeRate) || 0) / 100;
    var feeFixed = Number(input.feeFixed) || 0;
    var vat = !!input.vatIncluded;
    var net = vat ? price / 1.1 : price;
    var fee = price * feeRate + feeFixed;
    var totalCost = cost + extra;
    var profit = net - fee - totalCost;
    var margin = net > 0 ? (profit / net) * 100 : 0;
    var denomBE = (vat ? 1 / 1.1 : 1) - feeRate;
    var breakEven = denomBE > 0.0001 ? (feeFixed + totalCost) / denomBE : null;
    var target = (Number(input.targetMargin) || 0) / 100;
    var denomT = (vat ? (1 - target) / 1.1 : (1 - target)) - feeRate;
    var targetPrice = denomT > 0.0001 ? (feeFixed + totalCost) / denomT : null;
    return {
      net: net, fee: fee, totalCost: totalCost, profit: profit, margin: margin,
      breakEven: breakEven, targetPrice: targetPrice
    };
  }

  function readInputs() {
    return {
      price: $('price').value,
      cost: $('cost').value,
      extra: $('extra').value,
      feeRate: $('feeRate').value,
      feeFixed: $('feeFixed').value,
      vatIncluded: $('vatIncluded').checked,
      targetMargin: $('targetMargin').value
    };
  }

  function render() {
    var r = calc(readInputs());
    $('outProfit').textContent = won(r.profit);
    $('outMargin').textContent = '마진율 ' + (isFinite(r.margin) ? r.margin.toFixed(1) : '0.0') + '%';
    $('outNet').textContent = won(r.net);
    $('outFee').textContent = won(r.fee);
    $('outCost').textContent = won(r.totalCost);
    $('outBreakEven').textContent = r.breakEven === null ? '계산 불가' : won(r.breakEven);
    $('outTargetPrice').textContent = r.targetPrice === null ? '수수료율이 너무 높아요' : won(r.targetPrice);
    var profitEl = $('outProfit');
    profitEl.style.color = r.profit < 0 ? '#d9486f' : '#2f9e83';
  }

  function bindPresets() {
    var buttons = document.querySelectorAll('.preset');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        for (var j = 0; j < buttons.length; j++) buttons[j].classList.remove('is-active');
        this.classList.add('is-active');
        var preset = PRESETS[this.getAttribute('data-preset')];
        if (preset) {
          $('feeRate').value = preset.feeRate;
          $('feeFixed').value = preset.feeFixed;
        }
        render();
      });
    }
  }

  function bindLinks() {
    var links = window.BILLCRAFT_LINKS || {};
    var nodes = document.querySelectorAll('[data-link-key]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-link-key');
      var url = links[key];
      if (!url || String(url).indexOf('PLACEHOLDER') === 0) {
        nodes[i].classList.add('is-disabled');
        nodes[i].setAttribute('aria-disabled', 'true');
        nodes[i].setAttribute('href', '#');
        nodes[i].setAttribute('data-status', 'placeholder');
      } else {
        nodes[i].setAttribute('href', url);
        nodes[i].setAttribute('target', '_blank');
        nodes[i].setAttribute('rel', 'noopener noreferrer');
      }
    }
  }

  function init() {
    var ids = ['price', 'cost', 'extra', 'feeRate', 'feeFixed', 'vatIncluded', 'targetMargin'];
    for (var i = 0; i < ids.length; i++) {
      $(ids[i]).addEventListener('input', render);
      $(ids[i]).addEventListener('change', render);
    }
    bindPresets();
    bindLinks();
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // exposed for offline verification
  window.BillCraftCalc = { calc: calc, won: won };
})();
