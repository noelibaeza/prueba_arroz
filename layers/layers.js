var wms_layers = [];

var format_provincias_argentina_0 = new ol.format.GeoJSON();
var features_provincias_argentina_0 = format_provincias_argentina_0.readFeatures(json_provincias_argentina_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_provincias_argentina_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincias_argentina_0.addFeatures(features_provincias_argentina_0);
var lyr_provincias_argentina_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincias_argentina_0, 
                style: style_provincias_argentina_0,
                popuplayertitle: 'provincias_argentina',
                interactive: false,
                title: '<img src="styles/legend/provincias_argentina_0.png" /> provincias_argentina'
            });
var format_ARROZ_CHACO_2023_24_1 = new ol.format.GeoJSON();
var features_ARROZ_CHACO_2023_24_1 = format_ARROZ_CHACO_2023_24_1.readFeatures(json_ARROZ_CHACO_2023_24_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ARROZ_CHACO_2023_24_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ARROZ_CHACO_2023_24_1.addFeatures(features_ARROZ_CHACO_2023_24_1);
var lyr_ARROZ_CHACO_2023_24_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ARROZ_CHACO_2023_24_1, 
                style: style_ARROZ_CHACO_2023_24_1,
                popuplayertitle: 'ARROZ_CHACO_2023_24',
                interactive: false,
                title: '<img src="styles/legend/ARROZ_CHACO_2023_24_1.png" /> ARROZ_CHACO_2023_24'
            });
var format_ARROZ_CORRIENTES_2023_24_2 = new ol.format.GeoJSON();
var features_ARROZ_CORRIENTES_2023_24_2 = format_ARROZ_CORRIENTES_2023_24_2.readFeatures(json_ARROZ_CORRIENTES_2023_24_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ARROZ_CORRIENTES_2023_24_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ARROZ_CORRIENTES_2023_24_2.addFeatures(features_ARROZ_CORRIENTES_2023_24_2);
var lyr_ARROZ_CORRIENTES_2023_24_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ARROZ_CORRIENTES_2023_24_2, 
                style: style_ARROZ_CORRIENTES_2023_24_2,
                popuplayertitle: 'ARROZ_CORRIENTES_2023_24',
                interactive: false,
                title: '<img src="styles/legend/ARROZ_CORRIENTES_2023_24_2.png" /> ARROZ_CORRIENTES_2023_24'
            });
var format_ARROZ_ER_2023_24_3 = new ol.format.GeoJSON();
var features_ARROZ_ER_2023_24_3 = format_ARROZ_ER_2023_24_3.readFeatures(json_ARROZ_ER_2023_24_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ARROZ_ER_2023_24_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ARROZ_ER_2023_24_3.addFeatures(features_ARROZ_ER_2023_24_3);
var lyr_ARROZ_ER_2023_24_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ARROZ_ER_2023_24_3, 
                style: style_ARROZ_ER_2023_24_3,
                popuplayertitle: 'ARROZ_ER_2023_24',
                interactive: false,
                title: '<img src="styles/legend/ARROZ_ER_2023_24_3.png" /> ARROZ_ER_2023_24'
            });
var format_ARROZ_FORMOSA_2023_24_4 = new ol.format.GeoJSON();
var features_ARROZ_FORMOSA_2023_24_4 = format_ARROZ_FORMOSA_2023_24_4.readFeatures(json_ARROZ_FORMOSA_2023_24_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ARROZ_FORMOSA_2023_24_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ARROZ_FORMOSA_2023_24_4.addFeatures(features_ARROZ_FORMOSA_2023_24_4);
var lyr_ARROZ_FORMOSA_2023_24_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ARROZ_FORMOSA_2023_24_4, 
                style: style_ARROZ_FORMOSA_2023_24_4,
                popuplayertitle: 'ARROZ_FORMOSA_2023_24',
                interactive: false,
                title: '<img src="styles/legend/ARROZ_FORMOSA_2023_24_4.png" /> ARROZ_FORMOSA_2023_24'
            });

lyr_provincias_argentina_0.setVisible(true);lyr_ARROZ_CHACO_2023_24_1.setVisible(true);lyr_ARROZ_CORRIENTES_2023_24_2.setVisible(true);lyr_ARROZ_ER_2023_24_3.setVisible(true);lyr_ARROZ_FORMOSA_2023_24_4.setVisible(true);
var layersList = [lyr_provincias_argentina_0,lyr_ARROZ_CHACO_2023_24_1,lyr_ARROZ_CORRIENTES_2023_24_2,lyr_ARROZ_ER_2023_24_3,lyr_ARROZ_FORMOSA_2023_24_4];
lyr_provincias_argentina_0.set('fieldAliases', {'PROVINCIA': 'PROVINCIA', 'REGION': 'REGION', 'COD_INDEC': 'COD_INDEC', 'POBLACION': 'POBLACION', });
lyr_ARROZ_CHACO_2023_24_1.set('fieldAliases', {'fid': 'fid', 'DPTO': 'DPTO', 'SUP': 'SUP', });
lyr_ARROZ_CORRIENTES_2023_24_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'DPTO': 'DPTO', 'SUP': 'SUP', });
lyr_ARROZ_ER_2023_24_3.set('fieldAliases', {'fid': 'fid', 'DEPTO': 'DEPTO', 'SUP': 'SUP', 'TOTAL_DPTO': 'TOTAL_DPTO', 'TOTAL': 'TOTAL', });
lyr_ARROZ_FORMOSA_2023_24_4.set('fieldAliases', {'fid': 'fid', 'DPTO': 'DPTO', 'SUP': 'SUP', });
lyr_provincias_argentina_0.set('fieldImages', {'PROVINCIA': '', 'REGION': '', 'COD_INDEC': '', 'POBLACION': '', });
lyr_ARROZ_CHACO_2023_24_1.set('fieldImages', {'fid': 'TextEdit', 'DPTO': 'TextEdit', 'SUP': 'TextEdit', });
lyr_ARROZ_CORRIENTES_2023_24_2.set('fieldImages', {'fid': '', 'id': '', 'DPTO': '', 'SUP': '', });
lyr_ARROZ_ER_2023_24_3.set('fieldImages', {'fid': '', 'DEPTO': '', 'SUP': '', 'TOTAL_DPTO': '', 'TOTAL': '', });
lyr_ARROZ_FORMOSA_2023_24_4.set('fieldImages', {'fid': '', 'DPTO': '', 'SUP': '', });
lyr_provincias_argentina_0.set('fieldLabels', {'PROVINCIA': 'no label', 'REGION': 'no label', 'COD_INDEC': 'no label', 'POBLACION': 'no label', });
lyr_ARROZ_CHACO_2023_24_1.set('fieldLabels', {'fid': 'no label', 'DPTO': 'hidden field', 'SUP': 'inline label - always visible', });
lyr_ARROZ_CORRIENTES_2023_24_2.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'no label', 'DPTO': 'no label', 'SUP': 'no label', });
lyr_ARROZ_ER_2023_24_3.set('fieldLabels', {'fid': 'no label', 'DEPTO': 'no label', 'SUP': 'no label', 'TOTAL_DPTO': 'no label', 'TOTAL': 'no label', });
lyr_ARROZ_FORMOSA_2023_24_4.set('fieldLabels', {'fid': 'no label', 'DPTO': 'no label', 'SUP': 'no label', });
lyr_ARROZ_FORMOSA_2023_24_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});