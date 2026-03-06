ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-11908350.068723, 3647480.785028, -11817605.073234, 3736045.593733]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_GanadorxseccAyun2024GanadorSeccionayun2024_1 = new ol.format.GeoJSON();
var features_GanadorxseccAyun2024GanadorSeccionayun2024_1 = format_GanadorxseccAyun2024GanadorSeccionayun2024_1.readFeatures(json_GanadorxseccAyun2024GanadorSeccionayun2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GanadorxseccAyun2024GanadorSeccionayun2024_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GanadorxseccAyun2024GanadorSeccionayun2024_1.addFeatures(features_GanadorxseccAyun2024GanadorSeccionayun2024_1);
var lyr_GanadorxseccAyun2024GanadorSeccionayun2024_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GanadorxseccAyun2024GanadorSeccionayun2024_1, 
                style: style_GanadorxseccAyun2024GanadorSeccionayun2024_1,
                popuplayertitle: 'Ganador x secc Ayun 2024 — Ganador Seccion ayun 2024',
                interactive: true,
    title: 'Ganador x secc Ayun 2024 — Ganador Seccion ayun 2024<br />\
    <img src="styles/legend/GanadorxseccAyun2024GanadorSeccionayun2024_1_0.png" /> frente +50 pts<br />\
    <img src="styles/legend/GanadorxseccAyun2024GanadorSeccionayun2024_1_1.png" /> frente 25-50 pts<br />\
    <img src="styles/legend/GanadorxseccAyun2024GanadorSeccionayun2024_1_2.png" /> frente 0-25 pts<br />\
    <img src="styles/legend/GanadorxseccAyun2024GanadorSeccionayun2024_1_3.png" /> morena +50 pts<br />\
    <img src="styles/legend/GanadorxseccAyun2024GanadorSeccionayun2024_1_4.png" /> morena 25-50 pts<br />\
    <img src="styles/legend/GanadorxseccAyun2024GanadorSeccionayun2024_1_5.png" /> morena 0-25 pts<br />' });
var format_primarias_publicas_2 = new ol.format.GeoJSON();
var features_primarias_publicas_2 = format_primarias_publicas_2.readFeatures(json_primarias_publicas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_primarias_publicas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_primarias_publicas_2.addFeatures(features_primarias_publicas_2);
cluster_primarias_publicas_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_primarias_publicas_2
});
var lyr_primarias_publicas_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_primarias_publicas_2, 
                style: style_primarias_publicas_2,
                popuplayertitle: 'primarias_publicas ',
                interactive: true,
                title: '<img src="styles/legend/primarias_publicas_2.png" /> primarias_publicas '
            });
var format_secundarias_publicas_3 = new ol.format.GeoJSON();
var features_secundarias_publicas_3 = format_secundarias_publicas_3.readFeatures(json_secundarias_publicas_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_secundarias_publicas_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_secundarias_publicas_3.addFeatures(features_secundarias_publicas_3);
cluster_secundarias_publicas_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_secundarias_publicas_3
});
var lyr_secundarias_publicas_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_secundarias_publicas_3, 
                style: style_secundarias_publicas_3,
                popuplayertitle: 'secundarias_publicas',
                interactive: true,
                title: '<img src="styles/legend/secundarias_publicas_3.png" /> secundarias_publicas'
            });
var format_DistritoLocal_4 = new ol.format.GeoJSON();
var features_DistritoLocal_4 = format_DistritoLocal_4.readFeatures(json_DistritoLocal_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DistritoLocal_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DistritoLocal_4.addFeatures(features_DistritoLocal_4);
var lyr_DistritoLocal_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DistritoLocal_4, 
                style: style_DistritoLocal_4,
                popuplayertitle: 'Distrito Local',
                interactive: true,
                title: '<img src="styles/legend/DistritoLocal_4.png" /> Distrito Local'
            });
var format_Iglesias_5 = new ol.format.GeoJSON();
var features_Iglesias_5 = format_Iglesias_5.readFeatures(json_Iglesias_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Iglesias_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Iglesias_5.addFeatures(features_Iglesias_5);
cluster_Iglesias_5 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Iglesias_5
});
var lyr_Iglesias_5 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Iglesias_5, 
                style: style_Iglesias_5,
                popuplayertitle: 'Iglesias',
                interactive: true,
                title: '<img src="styles/legend/Iglesias_5.png" /> Iglesias'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GanadorxseccAyun2024GanadorSeccionayun2024_1.setVisible(true);lyr_primarias_publicas_2.setVisible(true);lyr_secundarias_publicas_3.setVisible(true);lyr_DistritoLocal_4.setVisible(true);lyr_Iglesias_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GanadorxseccAyun2024GanadorSeccionayun2024_1,lyr_primarias_publicas_2,lyr_secundarias_publicas_3,lyr_DistritoLocal_4,lyr_Iglesias_5];
lyr_GanadorxseccAyun2024GanadorSeccionayun2024_1.set('fieldAliases', {'fid': 'fid', 'distrito_f': 'distrito_f', 'distrito_l': 'distrito_l', 'seccion': 'seccion', 'ln': 'ln', 'part': 'part', 'votos 24 ayun juarez_vt morena': 'votos 24 ayun juarez_vt morena', 'votos 24 ayun juarez_vt frente': 'votos 24 ayun juarez_vt frente', 'votos 24 ayun juarez_votos total': 'votos 24 ayun juarez_votos total', 'votos 24 ayun juarez_morena %': 'votos 24 ayun juarez_morena %', 'votos 24 ayun juarez_frente %': 'votos 24 ayun juarez_frente %', 'votos 24 ayun juarez_diff': 'votos 24 ayun juarez_diff', 'votos 24 ayun juarez_ganador': 'votos 24 ayun juarez_ganador', 'votos 24 ayun juarez_partc': 'votos 24 ayun juarez_partc', });
lyr_primarias_publicas_2.set('fieldAliases', {'modalidad': 'modalidad', 'nombre': 'nombre', 'direccion': 'direccion', 'clave': 'clave', 'tamujeres': 'tamujeres', 'tahombres': 'tahombres', 'talumnos': 'talumnos', });
lyr_secundarias_publicas_3.set('fieldAliases', {'clave': 'clave', 'nombre': 'nombre', 'direccion': 'direccion', 'mujeres': 'mujeres', 'hombres': 'hombres', 'total': 'total', 'modalidad': 'modalidad', });
lyr_DistritoLocal_4.set('fieldAliases', {'DISTRITO_L': 'DISTRITO_L', 'LN': 'LN', });
lyr_Iglesias_5.set('fieldAliases', {'nombre': 'nombre', 'direccion': 'direccion', });
lyr_GanadorxseccAyun2024GanadorSeccionayun2024_1.set('fieldImages', {'fid': 'TextEdit', 'distrito_f': 'TextEdit', 'distrito_l': 'TextEdit', 'seccion': 'TextEdit', 'ln': 'TextEdit', 'part': 'TextEdit', 'votos 24 ayun juarez_vt morena': 'TextEdit', 'votos 24 ayun juarez_vt frente': 'TextEdit', 'votos 24 ayun juarez_votos total': 'TextEdit', 'votos 24 ayun juarez_morena %': 'TextEdit', 'votos 24 ayun juarez_frente %': 'TextEdit', 'votos 24 ayun juarez_diff': 'TextEdit', 'votos 24 ayun juarez_ganador': 'TextEdit', 'votos 24 ayun juarez_partc': 'TextEdit', });
lyr_primarias_publicas_2.set('fieldImages', {'modalidad': 'TextEdit', 'nombre': 'TextEdit', 'direccion': 'TextEdit', 'clave': 'TextEdit', 'tamujeres': 'TextEdit', 'tahombres': 'TextEdit', 'talumnos': 'TextEdit', });
lyr_secundarias_publicas_3.set('fieldImages', {'clave': '', 'nombre': '', 'direccion': '', 'mujeres': '', 'hombres': '', 'total': '', 'modalidad': '', });
lyr_DistritoLocal_4.set('fieldImages', {'DISTRITO_L': 'Range', 'LN': 'TextEdit', });
lyr_Iglesias_5.set('fieldImages', {'nombre': '', 'direccion': '', });
lyr_GanadorxseccAyun2024GanadorSeccionayun2024_1.set('fieldLabels', {'fid': 'no label', 'distrito_f': 'header label - visible with data', 'distrito_l': 'header label - visible with data', 'seccion': 'header label - visible with data', 'ln': 'header label - visible with data', 'part': 'header label - visible with data', 'votos 24 ayun juarez_vt morena': 'header label - visible with data', 'votos 24 ayun juarez_vt frente': 'header label - visible with data', 'votos 24 ayun juarez_votos total': 'header label - visible with data', 'votos 24 ayun juarez_morena %': 'header label - visible with data', 'votos 24 ayun juarez_frente %': 'header label - visible with data', 'votos 24 ayun juarez_diff': 'header label - visible with data', 'votos 24 ayun juarez_ganador': 'header label - visible with data', 'votos 24 ayun juarez_partc': 'header label - visible with data', });
lyr_primarias_publicas_2.set('fieldLabels', {'modalidad': 'header label - always visible', 'nombre': 'header label - visible with data', 'direccion': 'header label - visible with data', 'clave': 'header label - visible with data', 'tamujeres': 'header label - visible with data', 'tahombres': 'header label - visible with data', 'talumnos': 'header label - visible with data', });
lyr_secundarias_publicas_3.set('fieldLabels', {'clave': 'header label - visible with data', 'nombre': 'header label - visible with data', 'direccion': 'header label - visible with data', 'mujeres': 'header label - visible with data', 'hombres': 'header label - visible with data', 'total': 'header label - visible with data', 'modalidad': 'header label - visible with data', });
lyr_DistritoLocal_4.set('fieldLabels', {'DISTRITO_L': 'header label - visible with data', 'LN': 'header label - visible with data', });
lyr_Iglesias_5.set('fieldLabels', {'nombre': 'header label - visible with data', 'direccion': 'header label - visible with data', });
lyr_Iglesias_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});