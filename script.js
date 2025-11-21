const input = document.getElementById('inputbox');
const buttons = document.querySelectorAll('button');

let str = "";

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const val = button.textContent.trim();

    if (val === 'AC') {
      str = "";
      input.value = "";
      return;
    }

    if (val === 'DEL') {
      str = str.slice(0, -1);
      input.value = str;
      return;
    }

    if (val === '=') {
      try {
        // convert percent sign to /100 (e.g. "50%" -> "50/100")
        const expression = str.replace(/%/g, '/100');

        // use Function instead of eval to evaluate arithmetic expression
        const result = Function('"use strict"; return (' + expression + ')')();

        // show result and allow further operations on it
        input.value = result;
        str = String(result);
      } catch (err) {
        input.value = "Error";
        str = "";
      }
      return;
    }

    // Append other values (numbers, operators, dot, 00, %)
    str += val;
    input.value = str;
  });
});
