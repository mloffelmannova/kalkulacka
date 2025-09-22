(function(){
  const expressionEl = document.getElementById('expression');
  const resultEl = document.getElementById('result');
  const keys = document.querySelectorAll('button.btn');

  let expr = '';

  function updateDisplay(){
    expressionEl.textContent = expr || '0';
  }

  function computeExpression(raw){
    if(!raw) return '0';
    const safe = raw.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
    try{
      const withPercent = safe.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
      const res = Function('return ('+withPercent+')')();
      if(res === Infinity || res === -Infinity) return 'Error';
      return Number.isFinite(res) ? String(res) : 'Error';
    }catch(e){
      return 'Error';
    }
  }

  function pressValue(val){
    if(val === '.'){
      const parts = expr.split(/[^0-9.]/);
      const last = parts[parts.length-1] || '';
      if(last.includes('.')) return;
      if(last === '') val = '0.';
    }
    expr += val;
    resultEl.textContent = computeExpression(expr);
    updateDisplay();
  }

  function doAction(action){
    if(action === 'clear'){
      expr = '';
      resultEl.textContent = '0';
      updateDisplay();
    }else if(action === 'back'){
      expr = expr.slice(0,-1);
      resultEl.textContent = computeExpression(expr);
      updateDisplay();
    }else if(action === 'percent'){
      expr += '%';
      resultEl.textContent = computeExpression(expr);
      updateDisplay();
    }else if(action === 'equals'){
      const out = computeExpression(expr);
      resultEl.textContent = out;
      expr = out === 'Error' ? '' : String(out);
      updateDisplay();
    }
  }

  keys.forEach(k=>{
    k.addEventListener('click', ()=>{
      const v = k.dataset.value;
      const a = k.dataset.action;
      if(v) pressValue(v);
      if(a) doAction(a);
    });
  });


  document.addEventListener('keydown', (e)=>{
    const key = e.key;

    if(/[0-9]/.test(key)){ 
      pressValue(key);
    } else if(key === '.' || key === ','){ 
      pressValue('.');
    } else if(key === '+' || key === '-' || key === '*' || key === '/'){
      if(key === '+') pressValue('+');
      if(key === '-') pressValue('−');
      if(key === '*') pressValue('×');
      if(key === '/') pressValue('÷');
    } else if(key === '%'){
      doAction('percent');
    } else if(key === 'Enter' || key === '='){
      doAction('equals');
    } else if(key === 'Backspace'){
      doAction('back');
    } else if(key === 'Escape'){
      doAction('clear');
    }
  });

})();
