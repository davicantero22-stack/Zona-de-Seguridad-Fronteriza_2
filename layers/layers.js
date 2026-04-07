var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_DISTRITOS_1 = new ol.format.GeoJSON();
var features_DISTRITOS_1 = format_DISTRITOS_1.readFeatures(json_DISTRITOS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DISTRITOS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DISTRITOS_1.addFeatures(features_DISTRITOS_1);
var lyr_DISTRITOS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DISTRITOS_1, 
                style: style_DISTRITOS_1,
                popuplayertitle: 'DISTRITOS',
                interactive: true,
    title: 'DISTRITOS<br />\
    <img src="styles/legend/DISTRITOS_1_0.png" /> FUERA<br />\
    <img src="styles/legend/DISTRITOS_1_1.png" /> PARCIAL<br />\
    <img src="styles/legend/DISTRITOS_1_2.png" /> TOTAL<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_DISTRITOS_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_DISTRITOS_1];
lyr_DISTRITOS_1.set('fieldAliases', {'id': 'id', 'area_km2': 'area_km2', 'objectid': 'objectid', 'cod_dpto': 'cod_dpto', 'codigo': 'codigo', 'nom_dist': 'nom_dist', 'cod_dist': 'cod_dist', 'seg_front': 'seg_front', });
lyr_DISTRITOS_1.set('fieldImages', {'id': 'TextEdit', 'area_km2': 'TextEdit', 'objectid': 'TextEdit', 'cod_dpto': 'TextEdit', 'codigo': 'TextEdit', 'nom_dist': 'TextEdit', 'cod_dist': 'TextEdit', 'seg_front': 'TextEdit', });
lyr_DISTRITOS_1.set('fieldLabels', {'id': 'inline label - always visible', 'area_km2': 'inline label - always visible', 'objectid': 'no label', 'cod_dpto': 'no label', 'codigo': 'inline label - always visible', 'nom_dist': 'hidden field', 'cod_dist': 'no label', 'seg_front': 'inline label - always visible', });
lyr_DISTRITOS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});