sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zsupplierinv',
            componentId: 'ZP_SUP_REQ_HDRList',
            contextPath: '/ZP_SUP_REQ_HDR'
        },
        CustomPageDefinitions
    );
});