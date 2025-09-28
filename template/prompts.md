### Prompt

Crea una página web que invierta en tiempo real el orden de una cadena de texto escrita por el usuario.  

**Requisitos:**
1. El proyecto debe estar dividido en dos archivos:  
   - `index.html`: estructura y estilos.  
   - `script.js`: toda la lógica en JavaScript.  

2. En el `index.html` solo se debe referenciar el archivo JS con:  
   <script src="script.js"></script> al final del <body>.

3. Debe existir un campo <input> donde el usuario escriba el texto.

4. El resultado invertido debe mostrarse en un <div> en tiempo real mientras el usuario escribe.

5. El resultado solo debe aparecer si el texto tiene más de 3 caracteres.

6. El <div> debe estar oculto por defecto y mostrarse solo cuando se cumpla la condición anterior.

**Importante:**
No debe existir botón, todo debe depender del evento de escritura (input).