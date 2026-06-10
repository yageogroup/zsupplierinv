sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zsupplierinv/test/integration/pages/ZP_SUP_REQ_HDRList",
	"zsupplierinv/test/integration/pages/ZP_SUP_REQ_HDRObjectPage",
	"zsupplierinv/test/integration/pages/ZP_SUP_REQ_ITMObjectPage"
], function (JourneyRunner, ZP_SUP_REQ_HDRList, ZP_SUP_REQ_HDRObjectPage, ZP_SUP_REQ_ITMObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zsupplierinv') + '/test/flp.html#app-preview',
        pages: {
			onTheZP_SUP_REQ_HDRList: ZP_SUP_REQ_HDRList,
			onTheZP_SUP_REQ_HDRObjectPage: ZP_SUP_REQ_HDRObjectPage,
			onTheZP_SUP_REQ_ITMObjectPage: ZP_SUP_REQ_ITMObjectPage
        },
        async: true
    });

    return runner;
});

