# Mi registro 🐾

App web para el celular, en español, para registrar en el momento lo que pasa en el día y llevarle la información al psicólogo. Tiene estilo pixel art nocturno, y Simba, un gato naranja, es la mascota.

## Qué tiene

- **⚡ Pasó algo:** autorregistro con fecha y hora, situación, emociones con intensidad (1–10), pensamientos con grado de creencia (0–10), qué hice después y un pensamiento alternativo.
- **🤐 Me callé / complací:** qué pasó, con quién, mi deseo, qué hice, por qué, si era deseo, responsabilidad u obligación autoimpuesta, y la emoción antes y después.
- **🌙 Ánimo de hoy:** ánimo del 1 al 10 con las caras de Simba, ansiedad del 0 al 10, emociones del día, horas de sueño, período, si hablaste con alguien, un logro chiquito y una nota.
- **🌉 Formulario puente:** las 4 preguntas para antes de cada sesión, guardadas por fecha de sesión.
- **📝 Anotar para la próxima sesión:** notas rápidas en cualquier momento de la semana. Aparecen solas en la pregunta 3 del formulario puente y en el resumen.
- **🎯 Objetivos:** semanales (máximo 5) y mensuales, con check y barra de progreso. Lo que no se cumplió se pasa a la semana siguiente con un toque, o se suelta.
- **🔁 Hábitos:** todos los días o X veces por semana. Se marcan en Inicio o en Objetivos (también días anteriores), y en el resumen y el CSV sale el % de cumplimiento.
- **📋 Resumen para terapia:** elegís el rango (por defecto, desde la última sesión). Trae el gráfico de ánimo con los días de período marcados, las emociones más frecuentes y la tabla de "Pasó algo" con el formato de la planilla, más los registros de "Me callé", los hábitos con su % de cumplimiento, los objetivos, el formulario puente y las notas para la sesión. Se exporta a PDF o se copia como texto.
- **💾 Tus datos:** backup e importación en un archivo JSON, y exportación a CSV.
- **💛 Día difícil:** respiración guiada de 1 minuto, tus personas de confianza, TelefonSeelsorge (0800 111 0 111) y el 112.
- Funciona sin internet y se puede instalar como app.

## Privacidad

Esta página es solo código: **no tiene servidor, cuentas ni base de datos.** Los registros se guardan en el almacenamiento del navegador del dispositivo donde usás la app y nunca se envían a ningún lado. Las tipografías vienen incluidas, así que la app tampoco hace consultas a servicios externos.

Por eso, **hacé backups** desde "Más" → "Descargar backup". Si borrás los datos del navegador o cambiás de celular, el backup es la única forma de recuperarlos.

## Instalar en Android

1. Abrí el link de la app en **Chrome**.
2. Menú ⋮ → **"Instalar app"** (o "Agregar a la pantalla principal").
3. Usá siempre la app instalada: los datos quedan guardados ahí.

## Archivos

- `index.html`: toda la app (HTML, CSS y JavaScript, sin dependencias).
- `sw.js`: guarda la app para usarla sin conexión.
- `manifest.json` e `icon-*.png`: instalación e ícono.
- `fonts/`: Pixelify Sans, Press Start 2P y Nunito, con licencia SIL Open Font License (ver `fonts/LICENSES.txt`).
