ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32718").setExtent([664500.499760, 5930782.146744, 673133.935903, 5936016.050019]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Reproyectadacomunas_1 = new ol.format.GeoJSON();
var features_Reproyectadacomunas_1 = format_Reproyectadacomunas_1.readFeatures(json_Reproyectadacomunas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Reproyectadacomunas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Reproyectadacomunas_1.addFeatures(features_Reproyectadacomunas_1);
var lyr_Reproyectadacomunas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Reproyectadacomunas_1, 
                style: style_Reproyectadacomunas_1,
                popuplayertitle: 'Reproyectada comunas',
                interactive: true,
                title: '<img src="styles/legend/Reproyectadacomunas_1.png" /> Reproyectada comunas'
            });
var format_Indicadores_barrios_AMC_2 = new ol.format.GeoJSON();
var features_Indicadores_barrios_AMC_2 = format_Indicadores_barrios_AMC_2.readFeatures(json_Indicadores_barrios_AMC_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Indicadores_barrios_AMC_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indicadores_barrios_AMC_2.addFeatures(features_Indicadores_barrios_AMC_2);
var lyr_Indicadores_barrios_AMC_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indicadores_barrios_AMC_2, 
                style: style_Indicadores_barrios_AMC_2,
                popuplayertitle: 'Indicadores_barrios_AMC',
                interactive: true,
                title: '<img src="styles/legend/Indicadores_barrios_AMC_2.png" /> Indicadores_barrios_AMC'
            });
var format_ATRACTIVOS_TURISTICOS_PUNTOS_3 = new ol.format.GeoJSON();
var features_ATRACTIVOS_TURISTICOS_PUNTOS_3 = format_ATRACTIVOS_TURISTICOS_PUNTOS_3.readFeatures(json_ATRACTIVOS_TURISTICOS_PUNTOS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_ATRACTIVOS_TURISTICOS_PUNTOS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ATRACTIVOS_TURISTICOS_PUNTOS_3.addFeatures(features_ATRACTIVOS_TURISTICOS_PUNTOS_3);
var lyr_ATRACTIVOS_TURISTICOS_PUNTOS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ATRACTIVOS_TURISTICOS_PUNTOS_3, 
                style: style_ATRACTIVOS_TURISTICOS_PUNTOS_3,
                popuplayertitle: 'ATRACTIVOS_TURISTICOS_PUNTOS',
                interactive: true,
    title: 'ATRACTIVOS_TURISTICOS_PUNTOS<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_0.png" /> Cafeteria paseo al mar<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_1.png" /> Ex mercado de talcahuano<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_2.png" /> Hotel mar sur<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_3.png" /> Hotel ruta de la vertiente<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_4.png" /> Iglesia pentecostal puerta la hermosa<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_5.png" /> Iglesia talcahuano chile<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_6.png" /> Iglesia universal de cristo zaror<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_7.png" /> Mirador la gloria<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_8.png" /> Monumento nacional sitio de memoria fuerte el morro de talcahuano<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_9.png" /> Parque sigma<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_10.png" /> Parroquia cristo salvador<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_11.png" /> Plaza waren<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_12.png" /> Restaurant santana soto sara<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_13.png" /> Vertiente santa julia<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_14.png" /> Zona de senderismo talud estudio<br />\
    <img src="styles/legend/ATRACTIVOS_TURISTICOS_PUNTOS_3_15.png" /> El bajon de mayben<br />' });
var format_Atractivos_turisticospoligonos_4 = new ol.format.GeoJSON();
var features_Atractivos_turisticospoligonos_4 = format_Atractivos_turisticospoligonos_4.readFeatures(json_Atractivos_turisticospoligonos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Atractivos_turisticospoligonos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Atractivos_turisticospoligonos_4.addFeatures(features_Atractivos_turisticospoligonos_4);
var lyr_Atractivos_turisticospoligonos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Atractivos_turisticospoligonos_4, 
                style: style_Atractivos_turisticospoligonos_4,
                popuplayertitle: 'Atractivos_turisticos.poligonos',
                interactive: true,
    title: 'Atractivos_turisticos.poligonos<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_0.png" /> <br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_1.png" /> Cancha de la vega<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_2.png" /> Estadio la bombonera<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_3.png" /> Estadio la Partal<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_4.png" /> Parque araucana<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_5.png" /> Parque desiderio garcia<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_6.png" /> Parque residencial las salinas<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_7.png" /> Parque villa san martin<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_8.png" /> Plaza de armas de talcahuano<br />\
    <img src="styles/legend/Atractivos_turisticospoligonos_4_9.png" /> Plaza santa cecilia<br />' });
var format_centroide_poligono_5 = new ol.format.GeoJSON();
var features_centroide_poligono_5 = format_centroide_poligono_5.readFeatures(json_centroide_poligono_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_centroide_poligono_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_centroide_poligono_5.addFeatures(features_centroide_poligono_5);
var lyr_centroide_poligono_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_centroide_poligono_5, 
                style: style_centroide_poligono_5,
                popuplayertitle: 'centroide_poligono',
                interactive: true,
    title: 'centroide_poligono<br />\
    <img src="styles/legend/centroide_poligono_5_0.png" /> Cancha de la vega<br />\
    <img src="styles/legend/centroide_poligono_5_1.png" /> Estadio la bombonera<br />\
    <img src="styles/legend/centroide_poligono_5_2.png" /> Estadio la Partal<br />\
    <img src="styles/legend/centroide_poligono_5_3.png" /> Parque araucana<br />\
    <img src="styles/legend/centroide_poligono_5_4.png" /> Parque desiderio garcia<br />\
    <img src="styles/legend/centroide_poligono_5_5.png" /> Parque residencial las salinas<br />\
    <img src="styles/legend/centroide_poligono_5_6.png" /> Parque villa san martin<br />\
    <img src="styles/legend/centroide_poligono_5_7.png" /> Plaza de armas de talcahuano<br />\
    <img src="styles/legend/centroide_poligono_5_8.png" /> Plaza santa cecilia<br />\
    <img src="styles/legend/centroide_poligono_5_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Reproyectadacomunas_1.setVisible(true);lyr_Indicadores_barrios_AMC_2.setVisible(true);lyr_ATRACTIVOS_TURISTICOS_PUNTOS_3.setVisible(true);lyr_Atractivos_turisticospoligonos_4.setVisible(true);lyr_centroide_poligono_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Reproyectadacomunas_1,lyr_Indicadores_barrios_AMC_2,lyr_ATRACTIVOS_TURISTICOS_PUNTOS_3,lyr_Atractivos_turisticospoligonos_4,lyr_centroide_poligono_5];
lyr_Reproyectadacomunas_1.set('fieldAliases', {'CUT_REG': 'CUT_REG', 'CUT_PROV': 'CUT_PROV', 'CUT_COM': 'CUT_COM', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'COMUNA': 'COMUNA', 'SUPERFICIE': 'SUPERFICIE', });
lyr_Indicadores_barrios_AMC_2.set('fieldAliases', {'Id': 'Id', 'Nombre': 'Nombre', 'Area': 'Area', 'hab_m2': 'hab_m2', 'Sum_Poblac': 'Sum_Poblac', 'av_hab': 'av_hab', 'Long_tLic': 'Long_tLic', 'Long_tNLic': 'Long_tNLic', 'Suma_Trans': 'Suma_Trans', 'porc_cober': 'porc_cober', 'Distance': 'Distance', 'LongcicloK': 'LongcicloK', 'Long_rvial': 'Long_rvial', });
lyr_ATRACTIVOS_TURISTICOS_PUNTOS_3.set('fieldAliases', {'id': 'id', 'NOMBRE': 'NOMBRE', 'X': 'X', 'Y': 'Y', 'Barrio': 'Barrio', 'Eleva_metr': 'Eleva_metr', 'Video': 'Video', });
lyr_Atractivos_turisticospoligonos_4.set('fieldAliases', {'id': 'id', 'Nombres': 'Nombres', 'X': 'X', 'Y': 'Y', 'Area': 'Area', 'Barrio': 'Barrio', });
lyr_centroide_poligono_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Nombres': 'Nombres', 'X': 'X', 'Y': 'Y', 'Area': 'Area', 'Barrio': 'Barrio', });
lyr_Reproyectadacomunas_1.set('fieldImages', {'CUT_REG': 'TextEdit', 'CUT_PROV': 'TextEdit', 'CUT_COM': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'COMUNA': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_Indicadores_barrios_AMC_2.set('fieldImages', {'Id': 'Range', 'Nombre': 'TextEdit', 'Area': 'TextEdit', 'hab_m2': 'TextEdit', 'Sum_Poblac': 'Range', 'av_hab': 'TextEdit', 'Long_tLic': 'TextEdit', 'Long_tNLic': 'TextEdit', 'Suma_Trans': 'TextEdit', 'porc_cober': 'TextEdit', 'Distance': 'TextEdit', 'LongcicloK': 'TextEdit', 'Long_rvial': 'TextEdit', });
lyr_ATRACTIVOS_TURISTICOS_PUNTOS_3.set('fieldImages', {'id': 'TextEdit', 'NOMBRE': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Barrio': 'TextEdit', 'Eleva_metr': 'TextEdit', 'Video': 'TextEdit', });
lyr_Atractivos_turisticospoligonos_4.set('fieldImages', {'id': 'TextEdit', 'Nombres': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Area': 'TextEdit', 'Barrio': 'TextEdit', });
lyr_centroide_poligono_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Nombres': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Area': 'TextEdit', 'Barrio': 'TextEdit', });
lyr_Reproyectadacomunas_1.set('fieldLabels', {'CUT_REG': 'inline label - always visible', 'CUT_PROV': 'inline label - always visible', 'CUT_COM': 'inline label - always visible', 'REGION': 'inline label - always visible', 'PROVINCIA': 'inline label - always visible', 'COMUNA': 'inline label - always visible', 'SUPERFICIE': 'inline label - always visible', });
lyr_Indicadores_barrios_AMC_2.set('fieldLabels', {'Id': 'inline label - always visible', 'Nombre': 'inline label - always visible', 'Area': 'inline label - always visible', 'hab_m2': 'inline label - always visible', 'Sum_Poblac': 'inline label - always visible', 'av_hab': 'inline label - always visible', 'Long_tLic': 'inline label - always visible', 'Long_tNLic': 'inline label - always visible', 'Suma_Trans': 'inline label - always visible', 'porc_cober': 'inline label - always visible', 'Distance': 'inline label - always visible', 'LongcicloK': 'inline label - always visible', 'Long_rvial': 'inline label - always visible', });
lyr_ATRACTIVOS_TURISTICOS_PUNTOS_3.set('fieldLabels', {'id': 'inline label - always visible', 'NOMBRE': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Barrio': 'inline label - always visible', 'Eleva_metr': 'inline label - always visible', 'Video': 'inline label - always visible', });
lyr_Atractivos_turisticospoligonos_4.set('fieldLabels', {'id': 'inline label - always visible', 'Nombres': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Area': 'inline label - always visible', 'Barrio': 'inline label - always visible', });
lyr_centroide_poligono_5.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'Nombres': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Area': 'inline label - always visible', 'Barrio': 'inline label - always visible', });
lyr_centroide_poligono_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});