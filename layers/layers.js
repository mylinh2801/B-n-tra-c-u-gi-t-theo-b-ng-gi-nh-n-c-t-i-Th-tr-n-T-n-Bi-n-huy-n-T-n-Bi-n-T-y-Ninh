ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:9209").setExtent([551878.920799, 1274129.301029, 558187.695201, 1278210.691816]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_GitNngNghip_2 = new ol.format.GeoJSON();
var features_GitNngNghip_2 = format_GitNngNghip_2.readFeatures(json_GitNngNghip_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9209'});
var jsonSource_GitNngNghip_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GitNngNghip_2.addFeatures(features_GitNngNghip_2);
var lyr_GitNngNghip_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GitNngNghip_2, 
                style: style_GitNngNghip_2,
                popuplayertitle: 'Giá đất Nông Nghiệp',
                interactive: true,
    title: 'Giá đất Nông Nghiệp<br />\
    <img src="styles/legend/GitNngNghip_2_0.png" /> 84000<br />\
    <img src="styles/legend/GitNngNghip_2_1.png" /> 100000<br />\
    <img src="styles/legend/GitNngNghip_2_2.png" /> 126000<br />\
    <img src="styles/legend/GitNngNghip_2_3.png" /> <br />' });
var format_GitPhiNngNghip_3 = new ol.format.GeoJSON();
var features_GitPhiNngNghip_3 = format_GitPhiNngNghip_3.readFeatures(json_GitPhiNngNghip_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9209'});
var jsonSource_GitPhiNngNghip_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GitPhiNngNghip_3.addFeatures(features_GitPhiNngNghip_3);
var lyr_GitPhiNngNghip_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GitPhiNngNghip_3, 
                style: style_GitPhiNngNghip_3,
                popuplayertitle: 'Giá đất Phi Nông Nghiệp',
                interactive: true,
    title: 'Giá đất Phi Nông Nghiệp<br />\
    <img src="styles/legend/GitPhiNngNghip_3_0.png" /> 200000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_1.png" /> 201600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_2.png" /> 213600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_3.png" /> 220800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_4.png" /> 221760<br />\
    <img src="styles/legend/GitPhiNngNghip_3_5.png" /> 226800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_6.png" /> 228000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_7.png" /> 232800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_8.png" /> 249600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_9.png" /> 254400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_10.png" /> 259200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_11.png" /> 259560<br />\
    <img src="styles/legend/GitPhiNngNghip_3_12.png" /> 268800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_13.png" /> 288000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_14.png" /> 293760<br />\
    <img src="styles/legend/GitPhiNngNghip_3_15.png" /> 295200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_16.png" /> 313200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_17.png" /> 316800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_18.png" /> 336000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_19.png" /> 350400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_20.png" /> 360000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_21.png" /> 364000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_22.png" /> 367200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_23.png" /> 370800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_24.png" /> 380160<br />\
    <img src="styles/legend/GitPhiNngNghip_3_25.png" /> 393600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_26.png" /> 436800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_27.png" /> 445200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_28.png" /> 446400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_29.png" /> 453600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_30.png" /> 470400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_31.png" /> 480000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_32.png" /> 492000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_33.png" /> 494400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_34.png" /> 504000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_35.png" /> 528000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_36.png" /> 540000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_37.png" /> 550800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_38.png" /> 552000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_39.png" /> 554400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_40.png" /> 561600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_41.png" /> 576240<br />\
    <img src="styles/legend/GitPhiNngNghip_3_42.png" /> 588000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_43.png" /> 612000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_44.png" /> 613200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_45.png" /> 624000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_46.png" /> 633600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_47.png" /> 636000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_48.png" /> 648000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_49.png" /> 658800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_50.png" /> 660000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_51.png" /> 672000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_52.png" /> 688800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_53.png" /> 696000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_54.png" /> 720000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_55.png" /> 732000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_56.png" /> 740880<br />\
    <img src="styles/legend/GitPhiNngNghip_3_57.png" /> 744000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_58.png" /> 747600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_59.png" /> 756000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_60.png" /> 764400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_61.png" /> 768000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_62.png" /> 792000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_63.png" /> 798000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_64.png" /> 809760<br />\
    <img src="styles/legend/GitPhiNngNghip_3_65.png" /> 816000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_66.png" /> 823200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_67.png" /> 828000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_68.png" /> 831600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_69.png" /> 840000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_70.png" /> 846000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_71.png" /> 856800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_72.png" /> 864000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_73.png" /> 864360<br />\
    <img src="styles/legend/GitPhiNngNghip_3_74.png" /> 865200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_75.png" /> 867600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_76.png" /> 876000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_77.png" /> 895200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_78.png" /> 900000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_79.png" /> 924000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_80.png" /> 948000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_81.png" /> 949200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_82.png" /> 957600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_83.png" /> 960000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_84.png" /> 984000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_85.png" /> 1041600<br />\
    <img src="styles/legend/GitPhiNngNghip_3_86.png" /> 1044000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_87.png" /> 1068000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_88.png" /> 1092000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_89.png" /> 1108800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_90.png" /> 1116000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_91.png" /> 1140000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_92.png" /> 1156800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_93.png" /> 1164000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_94.png" /> 1176000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_95.png" /> 1188000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_96.png" /> 1200000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_97.png" /> 1215300<br />\
    <img src="styles/legend/GitPhiNngNghip_3_98.png" /> 1224000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_99.png" /> 1234800<br />\
    <img src="styles/legend/GitPhiNngNghip_3_100.png" /> 1236000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_101.png" /> 1248000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_102.png" /> 1260000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_103.png" /> 1272000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_104.png" /> 1279200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_105.png" /> 1356000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_106.png" /> 1368000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_107.png" /> 1380000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_108.png" /> 1395000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_109.png" /> 1404000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_110.png" /> 1428000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_111.png" /> 1488000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_112.png" /> 1560000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_113.png" /> 1620400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_114.png" /> 1680000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_115.png" /> 1788000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_116.png" /> 1790400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_117.png" /> 1800000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_118.png" /> 1836000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_119.png" /> 1848000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_120.png" /> 1860000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_121.png" /> 1940400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_122.png" /> 2024400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_123.png" /> 2196000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_124.png" /> 2400000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_125.png" /> 2558400<br />\
    <img src="styles/legend/GitPhiNngNghip_3_126.png" /> 2640000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_127.png" /> 2772000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_128.png" /> 2835700<br />\
    <img src="styles/legend/GitPhiNngNghip_3_129.png" /> 2881200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_130.png" /> 2892000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_131.png" /> 3133200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_132.png" /> 3255000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_133.png" /> 3960000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_134.png" /> 4051000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_135.png" /> 4116000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_136.png" /> 4476000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_137.png" /> 4477200<br />\
    <img src="styles/legend/GitPhiNngNghip_3_138.png" /> 4650000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_139.png" /> 4848000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_140.png" /> 5880000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_141.png" /> 6396000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_142.png" /> 6636000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_143.png" /> 7872000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_144.png" /> 8400000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_145.png" /> 9480000<br />\
    <img src="styles/legend/GitPhiNngNghip_3_146.png" /> <br />' });
var format_Hintrng_4 = new ol.format.GeoJSON();
var features_Hintrng_4 = format_Hintrng_4.readFeatures(json_Hintrng_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9209'});
var jsonSource_Hintrng_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hintrng_4.addFeatures(features_Hintrng_4);
var lyr_Hintrng_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hintrng_4, 
                style: style_Hintrng_4,
                popuplayertitle: 'Hiện trạng ',
                interactive: true,
    title: 'Hiện trạng <br />\
    <img src="styles/legend/Hintrng_4_0.png" /> <br />\
    <img src="styles/legend/Hintrng_4_1.png" /> Đất bằng trồng cây hàng năm khác<br />\
    <img src="styles/legend/Hintrng_4_2.png" /> Đất an ninh<br />\
    <img src="styles/legend/Hintrng_4_3.png" /> Đất trồng cây lâu năm<br />\
    <img src="styles/legend/Hintrng_4_4.png" /> Đất quốc phòng<br />\
    <img src="styles/legend/Hintrng_4_5.png" /> Đất công trình hạ tầng bưu chính, viễn thông, công nghệ thông tin<br />\
    <img src="styles/legend/Hintrng_4_6.png" /> Đất chợ dân sinh, chợ đầu mối<br />\
    <img src="styles/legend/Hintrng_4_7.png" /> Đất xây dựng cơ sở giáo dục và đào tạo<br />\
    <img src="styles/legend/Hintrng_4_8.png" /> Đất công trình giao thông<br />\
    <img src="styles/legend/Hintrng_4_9.png" /> Đất xây dựng cơ sở khoa học và công nghệ<br />\
    <img src="styles/legend/Hintrng_4_10.png" /> Đất khu vui chơi, giải trí công cộng, sinh hoạt cộng đồng<br />\
    <img src="styles/legend/Hintrng_4_11.png" /> Đất sinh hoạt cộng đồng<br />\
    <img src="styles/legend/Hintrng_4_12.png" /> Đất công trình thủy lợi<br />\
    <img src="styles/legend/Hintrng_4_13.png" /> Đất xây dựng cơ sở thể dục, thể thao<br />\
    <img src="styles/legend/Hintrng_4_14.png" /> Đất xây dựng cơ sở văn hóa<br />\
    <img src="styles/legend/Hintrng_4_15.png" /> Đất xây dựng cơ sở y tế<br />\
    <img src="styles/legend/Hintrng_4_16.png" /> Đất trồng lúa còn lại<br />\
    <img src="styles/legend/Hintrng_4_17.png" /> Đất nương rẫy trồng cây hàng năm khác<br />\
    <img src="styles/legend/Hintrng_4_18.png" /> Đất nuôi trồng thủy sản<br />\
    <img src="styles/legend/Hintrng_4_19.png" /> Đất ở tại đô thị<br />\
    <img src="styles/legend/Hintrng_4_20.png" /> Đất ở tại đô thị + Đất trồng cây lâu <br />\
    <img src="styles/legend/Hintrng_4_21.png" /> Đất ở tại đô thị + Đất bằng trồng cây hàng năm khác<br />\
    <img src="styles/legend/Hintrng_4_22.png" /> Đất ở tại đô thị + Đất trồng cây lâu năm<br />\
    <img src="styles/legend/Hintrng_4_23.png" /> Đất có mặt nước dạng sông, ngòi, kênh, rạch, suối<br />\
    <img src="styles/legend/Hintrng_4_24.png" /> Đất thương mại, dịch vụ<br />\
    <img src="styles/legend/Hintrng_4_25.png" /> Đất tôn giáo<br />\
    <img src="styles/legend/Hintrng_4_26.png" /> Đất xây dựng trụ sở cơ quan<br />' });
var format_thuadattong_5 = new ol.format.GeoJSON();
var features_thuadattong_5 = format_thuadattong_5.readFeatures(json_thuadattong_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9209'});
var jsonSource_thuadattong_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_thuadattong_5.addFeatures(features_thuadattong_5);
var lyr_thuadattong_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_thuadattong_5, 
                style: style_thuadattong_5,
                popuplayertitle: 'thuadattong',
                interactive: true,
                title: '<img src="styles/legend/thuadattong_5.png" /> thuadattong'
            });
var format_Thyh_6 = new ol.format.GeoJSON();
var features_Thyh_6 = format_Thyh_6.readFeatures(json_Thyh_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9209'});
var jsonSource_Thyh_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Thyh_6.addFeatures(features_Thyh_6);
var lyr_Thyh_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Thyh_6, 
                style: style_Thyh_6,
                popuplayertitle: 'Thủy hệ',
                interactive: false,
                title: '<img src="styles/legend/Thyh_6.png" /> Thủy hệ'
            });
var format_nggiaothng_7 = new ol.format.GeoJSON();
var features_nggiaothng_7 = format_nggiaothng_7.readFeatures(json_nggiaothng_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9209'});
var jsonSource_nggiaothng_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nggiaothng_7.addFeatures(features_nggiaothng_7);
var lyr_nggiaothng_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nggiaothng_7, 
                style: style_nggiaothng_7,
                popuplayertitle: 'Đường giao thông',
                interactive: false,
                title: '<img src="styles/legend/nggiaothng_7.png" /> Đường giao thông'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_GitNngNghip_2.setVisible(false);lyr_GitPhiNngNghip_3.setVisible(false);lyr_Hintrng_4.setVisible(false);lyr_thuadattong_5.setVisible(false);lyr_Thyh_6.setVisible(true);lyr_nggiaothng_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleSatelliteHybrid_1,lyr_GitNngNghip_2,lyr_GitPhiNngNghip_3,lyr_Hintrng_4,lyr_thuadattong_5,lyr_Thyh_6,lyr_nggiaothng_7];
lyr_GitNngNghip_2.set('fieldAliases', {'soto': 'Số tờ', 'sothua': 'Số thửa', 'CSD': 'Chủ sử dụng', 'Dientich': 'Diện tích', 'Doituong': 'Đối tượng', 'Loaidat': 'Loại đất', 'ODT': 'ODT', 'Duong': 'Đường', 'Doan': 'Đoạn', 'Heso': 'Hệ số', 'ODTgoc': 'ODT gốc', 'Ghichu': 'Ghi chú', 'TMD': 'TMD', 'CSK': 'CSK', 'LUA': 'LUA', 'HNK': 'HNK', 'CLN': 'CLN', 'RSX': 'RSX', 'NTS': 'NTS', 'Vị trí': 'Vị trí', 'To_Thua': 'Tờ_thửa', });
lyr_GitPhiNngNghip_3.set('fieldAliases', {'soto': 'soto', 'sothua': 'sothua', 'CSD': 'CSD', 'Dientich': 'Dientich', 'Doituong': 'Doituong', 'Loaidat': 'Loaidat', 'ODT': 'ODT', 'Duong': 'Duong', 'Doan': 'Doan', 'Heso': 'Heso', 'ODTgoc': 'ODTgoc', 'Ghichu': 'Ghichu', 'TMD': 'TMD', 'CSK': 'CSK', 'LUA': 'LUA', 'HNK': 'HNK', 'CLN': 'CLN', 'RSX': 'RSX', 'NTS': 'NTS', 'Vị trí': 'Vị trí', 'To_Thua': 'To_Thua', });
lyr_Hintrng_4.set('fieldAliases', {'soto': 'Số tờ', 'sothua': 'Số thửa', 'CSD': 'Chủ sử dụng', 'Dientich': 'Diện tích ', 'Doituong': 'Đối tượng', 'Loaidat': 'Loại đất ', 'ODT': 'ODT', 'Duong': 'Đường', 'Doan': 'Đoạn', 'Heso': 'Hệ số ', 'ODTgoc': 'ODT gốc ', 'Ghichu': 'Ghi chú ', 'TMD': 'TMD', 'CSK': 'CSK', 'LUA': 'LUA', 'HNK': 'HNK', 'CLN': 'CLN', 'RSX': 'RSX', 'NTS': 'NTS', 'Vị trí': 'Vị trí', 'To_Thua': 'Tờ_thửa', });
lyr_thuadattong_5.set('fieldAliases', {'soto': 'soto', 'sothua': 'sothua', 'CSD': 'CSD', 'Dientich': 'Dientich', 'Doituong': 'Doituong', 'Loaidat': 'Loaidat', 'ODT': 'ODT', 'Duong': 'Duong', 'Doan': 'Doan', 'Heso': 'Heso', 'ODTgoc': 'ODTgoc', 'Ghichu': 'Ghichu', 'TMD': 'TMD', 'CSK': 'CSK', 'LUA': 'LUA', 'HNK': 'HNK', 'CLN': 'CLN', 'RSX': 'RSX', 'NTS': 'NTS', 'Vị trí': 'Vị trí', 'To_Thua': 'To_Thua', });
lyr_Thyh_6.set('fieldAliases', {'soto': 'soto', 'sothua': 'sothua', 'CSD': 'CSD', 'Dientich': 'Dientich', 'Doituong': 'Doituong', 'Loaidat': 'Loaidat', 'ODT': 'ODT', 'Duong': 'Duong', 'Doan': 'Doan', 'Heso': 'Heso', 'ODTgoc': 'ODTgoc', 'Ghichu': 'Ghichu', 'TMD': 'TMD', 'CSK': 'CSK', 'LUA': 'LUA', 'HNK': 'HNK', 'CLN': 'CLN', 'RSX': 'RSX', 'NTS': 'NTS', 'Vị trí': 'Vị trí', 'To_Thua': 'To_Thua', });
lyr_nggiaothng_7.set('fieldAliases', {'Tenduong': 'Tên đường', 'Logioi': 'Lộ giới ', 'Doan': 'Đoạn ', 'ODT': 'ODT', 'Loaiduong': 'Loại đường ', });
lyr_GitNngNghip_2.set('fieldImages', {'soto': 'TextEdit', 'sothua': 'TextEdit', 'CSD': 'TextEdit', 'Dientich': 'TextEdit', 'Doituong': 'TextEdit', 'Loaidat': 'TextEdit', 'ODT': 'TextEdit', 'Duong': 'TextEdit', 'Doan': 'TextEdit', 'Heso': 'TextEdit', 'ODTgoc': 'TextEdit', 'Ghichu': 'TextEdit', 'TMD': 'TextEdit', 'CSK': 'TextEdit', 'LUA': 'TextEdit', 'HNK': 'TextEdit', 'CLN': 'TextEdit', 'RSX': 'TextEdit', 'NTS': 'TextEdit', 'Vị trí': 'TextEdit', 'To_Thua': 'TextEdit', });
lyr_GitPhiNngNghip_3.set('fieldImages', {'soto': 'TextEdit', 'sothua': 'TextEdit', 'CSD': 'TextEdit', 'Dientich': 'TextEdit', 'Doituong': 'TextEdit', 'Loaidat': 'TextEdit', 'ODT': 'TextEdit', 'Duong': 'TextEdit', 'Doan': 'TextEdit', 'Heso': 'TextEdit', 'ODTgoc': 'TextEdit', 'Ghichu': 'TextEdit', 'TMD': 'TextEdit', 'CSK': 'TextEdit', 'LUA': 'TextEdit', 'HNK': 'TextEdit', 'CLN': 'TextEdit', 'RSX': 'TextEdit', 'NTS': 'TextEdit', 'Vị trí': 'TextEdit', 'To_Thua': 'TextEdit', });
lyr_Hintrng_4.set('fieldImages', {'soto': 'TextEdit', 'sothua': 'TextEdit', 'CSD': 'TextEdit', 'Dientich': 'TextEdit', 'Doituong': 'TextEdit', 'Loaidat': 'TextEdit', 'ODT': 'TextEdit', 'Duong': 'TextEdit', 'Doan': 'TextEdit', 'Heso': 'TextEdit', 'ODTgoc': 'TextEdit', 'Ghichu': 'TextEdit', 'TMD': 'TextEdit', 'CSK': 'TextEdit', 'LUA': 'TextEdit', 'HNK': 'TextEdit', 'CLN': 'TextEdit', 'RSX': 'TextEdit', 'NTS': 'TextEdit', 'Vị trí': 'TextEdit', 'To_Thua': 'TextEdit', });
lyr_thuadattong_5.set('fieldImages', {'soto': 'TextEdit', 'sothua': 'TextEdit', 'CSD': 'TextEdit', 'Dientich': 'TextEdit', 'Doituong': 'TextEdit', 'Loaidat': 'TextEdit', 'ODT': 'TextEdit', 'Duong': 'TextEdit', 'Doan': 'TextEdit', 'Heso': 'TextEdit', 'ODTgoc': 'TextEdit', 'Ghichu': 'TextEdit', 'TMD': 'TextEdit', 'CSK': 'TextEdit', 'LUA': 'TextEdit', 'HNK': 'TextEdit', 'CLN': 'TextEdit', 'RSX': 'TextEdit', 'NTS': 'TextEdit', 'Vị trí': 'TextEdit', 'To_Thua': 'TextEdit', });
lyr_Thyh_6.set('fieldImages', {'soto': 'TextEdit', 'sothua': 'TextEdit', 'CSD': 'TextEdit', 'Dientich': 'TextEdit', 'Doituong': 'TextEdit', 'Loaidat': 'TextEdit', 'ODT': 'TextEdit', 'Duong': 'TextEdit', 'Doan': 'TextEdit', 'Heso': 'TextEdit', 'ODTgoc': 'TextEdit', 'Ghichu': 'TextEdit', 'TMD': 'TextEdit', 'CSK': 'TextEdit', 'LUA': 'TextEdit', 'HNK': 'TextEdit', 'CLN': 'TextEdit', 'RSX': 'TextEdit', 'NTS': 'TextEdit', 'Vị trí': 'TextEdit', 'To_Thua': 'TextEdit', });
lyr_nggiaothng_7.set('fieldImages', {'Tenduong': 'TextEdit', 'Logioi': 'TextEdit', 'Doan': 'TextEdit', 'ODT': 'TextEdit', 'Loaiduong': 'TextEdit', });
lyr_GitNngNghip_2.set('fieldLabels', {'soto': 'inline label - visible with data', 'sothua': 'inline label - visible with data', 'CSD': 'inline label - visible with data', 'Dientich': 'inline label - visible with data', 'Doituong': 'inline label - visible with data', 'Loaidat': 'inline label - visible with data', 'ODT': 'inline label - visible with data', 'Duong': 'inline label - visible with data', 'Doan': 'inline label - visible with data', 'Heso': 'inline label - visible with data', 'ODTgoc': 'inline label - visible with data', 'Ghichu': 'no label', 'TMD': 'inline label - visible with data', 'CSK': 'inline label - visible with data', 'LUA': 'inline label - visible with data', 'HNK': 'inline label - visible with data', 'CLN': 'inline label - visible with data', 'RSX': 'inline label - visible with data', 'NTS': 'inline label - visible with data', 'Vị trí': 'hidden field', 'To_Thua': 'hidden field', });
lyr_GitPhiNngNghip_3.set('fieldLabels', {'soto': 'inline label - visible with data', 'sothua': 'inline label - visible with data', 'CSD': 'inline label - visible with data', 'Dientich': 'inline label - visible with data', 'Doituong': 'inline label - visible with data', 'Loaidat': 'inline label - visible with data', 'ODT': 'inline label - visible with data', 'Duong': 'inline label - visible with data', 'Doan': 'inline label - visible with data', 'Heso': 'inline label - visible with data', 'ODTgoc': 'inline label - visible with data', 'Ghichu': 'hidden field', 'TMD': 'inline label - visible with data', 'CSK': 'inline label - visible with data', 'LUA': 'inline label - visible with data', 'HNK': 'inline label - visible with data', 'CLN': 'inline label - visible with data', 'RSX': 'inline label - visible with data', 'NTS': 'inline label - visible with data', 'Vị trí': 'hidden field', 'To_Thua': 'hidden field', });
lyr_Hintrng_4.set('fieldLabels', {'soto': 'inline label - visible with data', 'sothua': 'inline label - visible with data', 'CSD': 'inline label - visible with data', 'Dientich': 'inline label - visible with data', 'Doituong': 'inline label - visible with data', 'Loaidat': 'inline label - visible with data', 'ODT': 'inline label - visible with data', 'Duong': 'inline label - visible with data', 'Doan': 'inline label - visible with data', 'Heso': 'inline label - visible with data', 'ODTgoc': 'inline label - visible with data', 'Ghichu': 'no label', 'TMD': 'inline label - visible with data', 'CSK': 'inline label - visible with data', 'LUA': 'inline label - visible with data', 'HNK': 'inline label - visible with data', 'CLN': 'inline label - visible with data', 'RSX': 'inline label - visible with data', 'NTS': 'inline label - visible with data', 'Vị trí': 'hidden field', 'To_Thua': 'hidden field', });
lyr_thuadattong_5.set('fieldLabels', {'soto': 'inline label - visible with data', 'sothua': 'inline label - visible with data', 'CSD': 'inline label - visible with data', 'Dientich': 'inline label - visible with data', 'Doituong': 'inline label - visible with data', 'Loaidat': 'inline label - visible with data', 'ODT': 'inline label - visible with data', 'Duong': 'inline label - visible with data', 'Doan': 'inline label - visible with data', 'Heso': 'inline label - visible with data', 'ODTgoc': 'inline label - visible with data', 'Ghichu': 'no label', 'TMD': 'inline label - visible with data', 'CSK': 'inline label - visible with data', 'LUA': 'inline label - visible with data', 'HNK': 'inline label - visible with data', 'CLN': 'inline label - visible with data', 'RSX': 'inline label - visible with data', 'NTS': 'inline label - visible with data', 'Vị trí': 'no label', 'To_Thua': 'no label', });
lyr_Thyh_6.set('fieldLabels', {'soto': 'hidden field', 'sothua': 'hidden field', 'CSD': 'hidden field', 'Dientich': 'hidden field', 'Doituong': 'hidden field', 'Loaidat': 'hidden field', 'ODT': 'hidden field', 'Duong': 'hidden field', 'Doan': 'hidden field', 'Heso': 'hidden field', 'ODTgoc': 'hidden field', 'Ghichu': 'hidden field', 'TMD': 'hidden field', 'CSK': 'hidden field', 'LUA': 'hidden field', 'HNK': 'hidden field', 'CLN': 'hidden field', 'RSX': 'hidden field', 'NTS': 'hidden field', 'Vị trí': 'hidden field', 'To_Thua': 'hidden field', });
lyr_nggiaothng_7.set('fieldLabels', {'Tenduong': 'inline label - visible with data', 'Logioi': 'inline label - visible with data', 'Doan': 'inline label - visible with data', 'ODT': 'inline label - visible with data', 'Loaiduong': 'inline label - visible with data', });
lyr_nggiaothng_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});