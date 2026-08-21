
export const pacientes = [
  {id:1,nombre:"Sergio Quispe", edad:28, sexo:"F", tel:"55 1234 5678", email:"paciente@demo.com", objetivo:"Bajar 5kg y mejorar energia", alergias:"Nueces", cond:"Hipotiroidismo leve", foto:"AT", color:"bg-emerald-100 text-emerald-700", registro:"2024-01-10"},
  {id:2,nombre:"Carlos Mendez", edad:34, sexo:"M", tel:"55 8765 4321", email:"carlos@ej.com", objetivo:"Ganancia muscular", alergias:"Ninguna", cond:"Ninguna", foto:"CM", color:"bg-blue-100 text-blue-700", registro:"2024-02-15"},
  {id:3,nombre:"Lucia Rivas", edad:22, sexo:"F", tel:"55 1111 2222", email:"lucia@ej.com", objetivo:"Controlar ansiedad por comida", alergias:"Lactosa", cond:"SOP", foto:"LR", color:"bg-pink-100 text-pink-700", registro:"2024-03-01"},
  {id:4,nombre:"Jorge Campos", edad:45, sexo:"M", tel:"55 3333 4444", email:"jorge@ej.com", objetivo:"Control de diabetes tipo 2", alergias:"Mariscos", cond:"Diabetes T2, HTA", foto:"JC", color:"bg-orange-100 text-orange-700", registro:"2024-01-20"},
  {id:5,nombre:"Valentina Ortiz", edad:31, sexo:"F", tel:"55 5555 6666", email:"vale@ej.com", objetivo:"Plan vegano equilibrado", alergias:"Gluten", cond:"Ninguna", foto:"VO", color:"bg-lime-100 text-lime-700", registro:"2024-02-28"},
  {id:6,nombre:"Roberto Diaz", edad:52, sexo:"M", tel:"55 7777 8888", email:"roberto@ej.com", objetivo:"Bajar colesterol", alergias:"Ninguna", cond:"Dislipidemia", foto:"RD", color:"bg-slate-200 text-slate-700", registro:"2024-03-10"},
  {id:7,nombre:"Sofia Herrera", edad:26, sexo:"F", tel:"55 9999 0000", email:"sofia@ej.com", objetivo:"Preparacion maraton", alergias:"Ninguna", cond:"Atleta", foto:"SH", color:"bg-purple-100 text-purple-700", registro:"2024-04-05"},
  {id:8,nombre:"Miguel Leon", edad:39, sexo:"M", tel:"55 1212 3434", email:"miguel@ej.com", objetivo:"Recomposicion corporal", alergias:"Huevo", cond:"Ninguna", foto:"ML", color:"bg-amber-100 text-amber-700", registro:"2024-04-12"},
];
export const citas = [
  {id:101,pacienteId:1,fecha:"2026-05-13",hora:"09:00",motivo:"Seguimiento mensual",estado:"confirmada",notas:"Traer estudios"},
  {id:102,pacienteId:2,fecha:"2026-05-13",hora:"10:00",motivo:"Primera consulta",estado:"agendada"},
  {id:103,pacienteId:3,fecha:"2026-05-13",hora:"11:30",motivo:"Ajuste plan vegano",estado:"confirmada"},
  {id:104,pacienteId:4,fecha:"2026-05-13",hora:"16:00",motivo:"Control diabetes",estado:"agendada"},
  {id:105,pacienteId:1,fecha:"2026-05-10",hora:"09:00",motivo:"Consulta seguimiento",estado:"realizada",notas:"Bajo 1.2kg"},
  {id:106,pacienteId:5,fecha:"2026-05-11",hora:"10:30",motivo:"Plan vegano",estado:"realizada"},
  {id:107,pacienteId:6,fecha:"2026-05-12",hora:"09:30",motivo:"Colesterol",estado:"cancelada"},
  {id:108,pacienteId:7,fecha:"2026-05-15",hora:"08:30",motivo:"Carga carbohidratos",estado:"agendada"},
  {id:109,pacienteId:8,fecha:"2026-05-16",hora:"11:00",motivo:"Recomposicion",estado:"agendada"},
  {id:110,pacienteId:2,fecha:"2026-04-20",hora:"10:00",motivo:"Evaluacion inicial",estado:"realizada"},
  {id:111,pacienteId:3,fecha:"2026-04-28",hora:"12:00",motivo:"Seguimiento",estado:"realizada"},
  {id:112,pacienteId:1,fecha:"2026-04-05",hora:"09:00",motivo:"Inicio tratamiento",estado:"realizada"},
  {id:113,pacienteId:4,fecha:"2026-05-18",hora:"15:00",motivo:"Control",estado:"confirmada"},
  {id:114,pacienteId:5,fecha:"2026-05-20",hora:"10:00",motivo:"Seguimiento",estado:"agendada"},
  {id:115,pacienteId:1,fecha:"2026-05-20",hora:"17:00",motivo:"Entrega nuevo plan",estado:"agendada"},
];
export const mediciones = {
  1: [{fecha:"2026-02-05",peso:68.5,talla:1.65,imc:25.1,cintura:78,cadera:96,grasa:32,musculo:34},{fecha:"2026-03-05",peso:67.2,talla:1.65,imc:24.7,cintura:76,cadera:95,grasa:30.5,musculo:35},{fecha:"2026-04-05",peso:66.0,talla:1.65,imc:24.2,cintura:74,cadera:94,grasa:29,musculo:36},{fecha:"2026-05-10",peso:65.1,talla:1.65,imc:23.9,cintura:73,cadera:93,grasa:28,musculo:36.5}],
  2: [{fecha:"2026-02-20",peso:82,talla:1.78,imc:25.8,cintura:88,cadera:102,grasa:18,musculo:42},{fecha:"2026-03-20",peso:83.1,talla:1.78,imc:26.2,cintura:89,cadera:103,grasa:17.5,musculo:43},{fecha:"2026-04-20",peso:84,talla:1.78,imc:26.5,cintura:89,cadera:104,grasa:16.8,musculo:44}],
  3: [{fecha:"2026-03-01",peso:60,talla:1.60,imc:23.4,cintura:70,cadera:90,grasa:28,musculo:33},{fecha:"2026-04-01",peso:59.5,talla:1.60,imc:23.2,cintura:69,cadera:89,grasa:27,musculo:34},{fecha:"2026-04-28",peso:59,talla:1.60,imc:23.0,cintura:68,cadera:88,grasa:26.5,musculo:34.5}],
  4: [{fecha:"2026-01-20",peso:92,talla:1.75,imc:30.0,cintura:102,cadera:108,grasa:32,musculo:35},{fecha:"2026-02-20",peso:90.5,talla:1.75,imc:29.5,cintura:100,cadera:106,grasa:30,musculo:36},{fecha:"2026-03-20",peso:89,talla:1.75,imc:29.0,cintura:98,cadera:105,grasa:28.5,musculo:37},{fecha:"2026-04-20",peso:87.8,talla:1.75,imc:28.6,cintura:96,cadera:103,grasa:27,musculo:38}],
  5: [{fecha:"2026-02-28",peso:62,talla:1.68,imc:21.9,cintura:68,cadera:92,grasa:22,musculo:36},{fecha:"2026-03-28",peso:61.8,talla:1.68,imc:21.8,cintura:67,cadera:91,grasa:21.5,musculo:36.5}],
  6: [{fecha:"2026-03-10",peso:88,talla:1.70,imc:30.4,cintura:100,cadera:104,grasa:31,musculo:33},{fecha:"2026-04-10",peso:86.5,talla:1.70,imc:29.9,cintura:98,cadera:102,grasa:29,musculo:34}],
  7: [{fecha:"2026-04-05",peso:55,talla:1.62,imc:20.9,cintura:64,cadera:88,grasa:18,musculo:38},{fecha:"2026-05-05",peso:54.8,talla:1.62,imc:20.8,cintura:63,cadera:87,grasa:17.5,musculo:39}],
  8: [{fecha:"2026-04-12",peso:78,talla:1.76,imc:25.1,cintura:84,cadera:98,grasa:20,musculo:40},{fecha:"2026-05-12",peso:77.2,talla:1.76,imc:24.9,cintura:82,cadera:97,grasa:19,musculo:41}],
};
export const planes = [
  {id:1,pacienteId:1,nombre:"Plan Hipocalorico Equilibrado - Fase 2",calorias:1600,prote:110,carb:160,grasa:55,fecha:"2026-05-10",activo:true,comidas:{desayuno:"Avena 40g + leche almendras + 1 huevo + fresas 100g",col1:"Yogur griego 150g + 10 almendras",comida:"Pechuga 120g + quinoa 60g + ensalada grande + 1cdta aceite oliva",col2:"Manzana + 15g crema cacahuate",cena:"Salmon 100g + verduras al vapor + 1/2 aguacate"},compras:["Avena","Leche almendras","Huevos","Fresas","Yogur griego","Almendras","Pechuga pollo","Quinoa","Mix ensalada","Aceite oliva","Manzana","Crema cacahuate","Salmon","Brocoli","Aguacate"]},
  {id:2,pacienteId:4,nombre:"Plan Control Glucemico 1800kcal",calorias:1800,prote:95,carb:180,grasa:60,fecha:"2026-04-20",activo:true,comidas:{desayuno:"2 claras + 1 huevo + nopales + 1 tortilla maiz",col1:"Guayaba + 10g nuez",comida:"Pescado blanco 130g + arroz integral 50g + verduras",col2:"Pepino + hummus 30g",cena:"Caldo pollo con verduras + 1 tortilla"},compras:["Huevos","Nopales","Tortilla maiz","Guayaba","Nuez","Pescado blanco","Arroz integral","Verduras mixtas","Pepino","Hummus","Pollo","Calabacita"]},
  {id:3,pacienteId:5,nombre:"Plan Vegano Alto Proteina",calorias:1900,prote:80,carb:220,grasa:65,fecha:"2026-03-28",activo:true,comidas:{desayuno:"Tofu revuelto 100g + pan integral + aguacate + frutos rojos",col1:"Batido proteina vegana + platano",comida:"Lentejas 80g + arroz integral + ensalada + tahini",col2:"Barra avena y datiles",cena:"Bowl garbanzos + verduras asadas + quinoa"},compras:["Tofu firme","Pan integral","Aguacate","Frutos rojos","Proteina vegana","Platano","Lentejas","Tahini","Datiles","Garbanzos","Quinoa"]},
];
