const { db } = require('./src/config/firebase');
const fs = require('fs');

const cargarCarta = () => {
    try {
        const data = fs.readFileSync('./carta.json', 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("❌ Error leyendo carta.json:", err);
        return [];
    }
};

const inicializarBaseDeDatos = async () => {
    const productos = cargarCarta();
    if (productos.length === 0) return;

    console.log("⏳ Limpiando y cargando productos en Firebase...");
    
    try {
        const collectionRef = db.collection('productos');
        const snapshot = await collectionRef.get();
        
        // 1. Borrar productos viejos para no tener duplicados sin imagen
        const batchDelete = db.batch();
        snapshot.docs.forEach((doc) => batchDelete.delete(doc.ref));
        await batchDelete.commit();
        console.log("🗑️ Colección antigua limpiada.");

        // 2. Subir los nuevos con el campo imagen
        const batchAdd = db.batch();
        productos.forEach((prod) => {
            const docRef = collectionRef.doc(); 
            batchAdd.set(docRef, {
                ...prod,
                disponible: true,
                fechaCreacion: new Date()
            });
        });

        await batchAdd.commit();
        console.log(`✅ ¡Éxito! Se han creado ${productos.length} productos con imágenes.`);
    } catch (error) {
        console.error("❌ Error en el proceso:", error);
    }
};

inicializarBaseDeDatos();