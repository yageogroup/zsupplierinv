sap.ui.define([
    "sap/m/MessageToast"
], function (MessageToast) {
    "use strict";

    var bSplitActive = false;
    var OBJECT_PAGE_ID = "zsupplierinv::ZP_SUP_REQ_HDRObjectPage--fe::ObjectPage";

   function openSplit(oPage, oBindingContext) {

    var oDomRef = oPage.getDomRef();

    if (!oDomRef) {
        MessageToast.show("DOM not found.");
        return;
    }

    var sKey = oBindingContext
        ? oBindingContext.getProperty("Invreq")
        : "";

    var sPdfUrl =
        "/sap/opu/odata4/sap/zui_sup_inv/srvd/" +
        "sap/zsd_sup_inv/0001/" +
        "ZP_SUP_REQ_HDR(Invreq='" +
        sKey +
        "',IsActiveEntity=true)/Filecontent";

    var oParentDom = oDomRef.parentElement;

    oParentDom.style.display = "flex";
    oParentDom.style.flexDirection = "row";
    oParentDom.style.width = "100%";
    oParentDom.style.height = "calc(100vh - 3rem)";
    oParentDom.style.overflow = "hidden";

    // Left Side - Object Page
    oDomRef.style.flexBasis = "55%";
    oDomRef.style.flexGrow = "0";
    oDomRef.style.flexShrink = "0";
    oDomRef.style.minWidth = "300px";
    oDomRef.style.height = "100%";
    oDomRef.style.overflowY = "auto";

    // Splitter
    var oSplitter = document.createElement("div");
    oSplitter.id = "splitterBar";
    oSplitter.style.width = "10px";
    oSplitter.style.cursor = "col-resize";
    oSplitter.style.background = "#b0b0b0";
    oSplitter.style.flexShrink = "0";
    oSplitter.style.height = "100%";
    oSplitter.style.zIndex = "9999";

    // Right Side
    var oRightDiv = document.createElement("div");

    oRightDiv.id = "splitRightPanel";
    oRightDiv.style.flex = "1";
    oRightDiv.style.minWidth = "300px";
    oRightDiv.style.height = "100%";
    oRightDiv.style.display = "flex";
    oRightDiv.style.flexDirection = "column";
    oRightDiv.style.borderLeft = "1px solid #ccc";
    oRightDiv.style.boxSizing = "border-box";

    oRightDiv.innerHTML =
        '<div style="display:flex;' +
        'align-items:center;' +
        'justify-content:space-between;' +
        'padding:8px 16px;' +
        'background:#f7f7f7;' +
        'border-bottom:1px solid #ccc;">' +

        '<span style="font-weight:bold;font-size:16px;">Source File</span>' +

        '<button id="splitCloseBtn"' +
        ' style="cursor:pointer;' +
        'border:none;' +
        'background:none;' +
        'font-size:20px;">✕</button>' +

        '</div>' +

        '<iframe id="pdfFrame" src="' + sPdfUrl + '"' +
        ' style="flex:1;width:100%;height:100%;border:none;">' +
        '</iframe>';

    oParentDom.appendChild(oSplitter);
    oParentDom.appendChild(oRightDiv);

    var oIframe = document.getElementById("pdfFrame");

    let isDragging = false;
    let pendingWidth = null;
    let animationFrame = null;

    oSplitter.addEventListener("mouseenter", function () {
        if (!isDragging) {
            oSplitter.style.background = "#666";
        }
    });

    oSplitter.addEventListener("mouseleave", function () {
        if (!isDragging) {
            oSplitter.style.background = "#b0b0b0";
        }
    });

    oSplitter.addEventListener("mousedown", function () {

        isDragging = true;

        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";

        if (oIframe) {
            oIframe.style.pointerEvents = "none";
        }

        oSplitter.style.background = "#444";
    });

    document.addEventListener("mousemove", function (e) {

        if (!isDragging) {
            return;
        }

        var parentRect = oParentDom.getBoundingClientRect();

        var leftWidth = e.clientX - parentRect.left;

        if (leftWidth < 300) {
            leftWidth = 300;
        }

        if (leftWidth > parentRect.width - 300) {
            leftWidth = parentRect.width - 300;
        }

        pendingWidth = leftWidth;

        if (!animationFrame) {

            animationFrame = requestAnimationFrame(function () {

                oDomRef.style.flexBasis =
                    pendingWidth + "px";

                animationFrame = null;
            });
        }
    });

    document.addEventListener("mouseup", function () {

        if (!isDragging) {
            return;
        }

        isDragging = false;

        document.body.style.cursor = "";
        document.body.style.userSelect = "";

        if (oIframe) {
            oIframe.style.pointerEvents = "auto";
        }

        oSplitter.style.background = "#666";
    });

    document
        .getElementById("splitCloseBtn")
        .addEventListener("click", function () {
            closeSplit(oPage);
        });

    bSplitActive = true;

    MessageToast.show("File opened.");
}

    function closeSplit(oPage) {

        var oDomRef = oPage.getDomRef();

        if (!oDomRef) {
            return;
        }

        var oParentDom = oDomRef.parentElement;

        var oRightDiv = document.getElementById("splitRightPanel");
        var oSplitter = document.getElementById("splitterBar");

        oDomRef.style.width = "";
        oDomRef.style.minWidth = "";
        oDomRef.style.height = "";
        oDomRef.style.overflowY = "";
        oDomRef.style.flexShrink = "";

        oParentDom.style.display = "";
        oParentDom.style.flexDirection = "";
        oParentDom.style.height = "";
        oParentDom.style.overflow = "";

        if (oSplitter) {
            oSplitter.remove();
        }

        if (oRightDiv) {
            oRightDiv.remove();
        }

        bSplitActive = false;

        MessageToast.show("File closed");
    }

    return {

        viewfilehandler: function (oContext) {

            var oPage = sap.ui.getCore().byId(OBJECT_PAGE_ID);

            if (!oPage) {
                MessageToast.show("Object Page not found");
                return;
            }

            var oBindingContext = oContext
                ? (oContext.getBindingContext
                    ? oContext.getBindingContext()
                    : oContext)
                : null;

            if (bSplitActive) {
                closeSplit(oPage);
            } else {
                openSplit(oPage, oBindingContext);
            }
        }
    };
});