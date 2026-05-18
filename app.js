 function generarFibonacci() {
      let n = parseInt(document.getElementById("numero").value);
      let resultado = document.getElementById("resultado");

      if (isNaN(n) || n < 1 || n > 50) {
        resultado.textContent = "Introduce un número válido entre 1 y 50";
        resultado.className = "text-center font-semibold p-4 rounded-2xl bg-yellow-100 text-yellow-700 border border-yellow-300 flex items-center justify-center";
        return;
      }

      let fib = [0, 1];

      for (let i = 2; i < n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
      }

      let display = fib.slice(0, n).join(", ");

      resultado.textContent = display;
      resultado.className = "text-center font-semibold p-4 rounded-2xl bg-green-100 text-green-700 border border-green-300 flex items-center justify-center flex-wrap";
    }