sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/BusyIndicator",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/List",
    "sap/m/StandardListItem",
    "sap/ui/core/Fragment"
], function (Controller, MessageToast, MessageBox, BusyIndicator, Dialog, Button, List, StandardListItem, Fragment) {
    "use strict";

    return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Menu_Principal", {

        varTableURL: "",
        varTableDocument: "",
        varTableT_CEN: "",
        varTableT_CON: "",
        varTableT_CON_DET: "",
        varTableT_CRONOGRAMA: "",
        varTableT_CTR_DET: "",
        varTableT_DOC: "",
        varTableT_EMP: "",
        varTableT_FAC: "",
        varTableT_FAC_DET: "",
        varTableT_FAC_POS: "",
        varTableT_OC: "",
        varTableT_OC_DET: "",
        varTableT_TIP_CAR: "",
        varTableT_USER: "",
        varTableT_USUARIO_EMP: "",
        varTableT_USUARIO_PRO: "",
        varTableT_USUARIO_LOGIN: "",
        token: "",
        varGlobalContadorIniS: 0,
        varGlobalContadorIniE: 0,
        onInit: function () {

            this.getView().addStyleClass("sapUiSizeCompact");
            //this.getRouter().getRoute("Vista_Menu_Principal").attachMatched(this._onRouteMatched, this);

            // Llamar modelo
            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");
            this.getView().byId("idMenuBar").addStyleClass("bg_fondoSinImg");
            this.getView().byId("idMenuBar").removeStyleClass("bg_fondoConImg");

            var oRouter = this.getOwnerComponent().getRouter(); //MM-AJUSTES-20250919
            oRouter.getRoute("Vista_Menu_Principal").attachPatternMatched(this._onRouteMatched2, this); //MM-AJUSTES-20250919
        },

        _onRouteMatched2: function (oEvent) { //MM-AJUSTES-20250919
            this.onAfterRendering();
        },

        onOpenDialog: function () {

            var oList = new List({
                items: [
                    new StandardListItem({
                        title: "Ingreso a Portal de Proveedores",
                        icon: "sap-icon://document",
                        type: "Active",
                        press: this.f_get_documento_manual_1.bind(this)
                    }),
                    new StandardListItem({
                        title: "Recepción de Facturas de Proveedores",
                        icon: "sap-icon://pdf-attachment",
                        type: "Active",
                        press: this.f_get_documento_manual_2.bind(this)
                    }),
                    new StandardListItem({
                        title: "Video Instructivo",
                        icon: "sap-icon://video",
                        type: "Active",
                        /* press: this.onItemPress.bind(this, "#") */
                    })
                ]
            });

            var oDialog = new Dialog({
                title: "Tutoriales",
                content: oList,
                beginButton: new Button({
                    text: "Cerrar",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        },
        f_get_documento_manual_1: function () {
            //this.f_get_archivo_fm("introduccion-programacion-sap-abap-paso.pdf");
            this.f_get_archivo_fm("Manual-de-usuario-Ingreso-a-nuevo-URL-Portal-de-proveedores.pdf");
        },
        f_get_documento_manual_2: function () {
            //this.f_get_archivo_fm("introduccion-programacion-sap-abap-paso.pdf");
            this.f_get_archivo_fm("Manual-de-usuario-Recepcion-de-Facturas-de-Proveedores.pdf");
        },
        f_get_archivo_fm: function (p_nombre_archivo) {


            var uri = "/dmsfm/" + p_nombre_archivo;
            var link = document.createElement("a");
            link.download = p_nombre_archivo;
            link.href = uri;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        },
        onItemPress: function (sUrl) {
            window.open(sUrl, "_blank");
        },
        f_open_ayuda: function () {
            var oDialog = this.byId("ayudaDialog");

            if (!oDialog) {
                console.error("Dialog no encontrado.");
                return;
            }

            //var sUrl = "https://rivercon-odoo17.odoo.com/es_PE";  // Reemplaza con la URL de tu página externa
            var sUrl = "../botpopup.html";  // Reemplaza con la URL de tu página externa
            var oIframe = oDialog.$().find('iframe')[0];

            if (oIframe) {
                oIframe.src = sUrl;
            } else {
                console.error("iframe no encontrado.");
            }
            oDialog.open();
        },

        onCloseDialog: function () {
            this.byId("ayudaDialog").close();
        },

        funObtenerIndIndicador: function () {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var oRespuesta = "";
            var oMaterial = this.getView().byId("idMaterial").getValue();

            var oDataIndiAdmi = oModel.getProperty("/listMatDetraccion");

            for (var i = 0; i < oDataIndiAdmi.length; i++) {
                if (oDataIndiAdmi[i].DE_NUM_MATERIAL === oMaterial) {
                    oOcion1 = 1;
                    oRespuesta = oDataIndiAdmi[i].NUMTP;
                }
            }

            console.log(oRespuesta);
            return oRespuesta;
        },

        funObtenerIndPorcentage: function () {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var oRespuesta = "";
            var oMaterial = this.getView().byId("idMaterial").getValue();

            var oDataIndiComp = oModel.getProperty("/codigoDetr");
            var oDataIndiAdmi = oModel.getProperty("/listMatDetraccion");

            var oOcion1 = 0;
            var oIndicador = "";
            for (var i = 0; i < oDataIndiAdmi.length; i++) {
                if (oDataIndiAdmi[i].DE_NUM_MATERIAL === oMaterial) {
                    oOcion1 = 1;
                    oIndicador = oDataIndiAdmi[i].NUMTP;
                }
            }
            console.log(oIndicador);

            if (oOcion1 === 1) {
                for (var i = 0; i < oDataIndiComp.length; i++) {
                    if (oDataIndiComp[i].codigo === oIndicador) {
                        oRespuesta = oDataIndiComp[i].porcent;
                    }
                }
            } else {
                oRespuesta = "";
            }

            console.log("Respuesta: " + oRespuesta);
            return oRespuesta;
        },

        funObtenerIndMonto: function () {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var oRespuesta = "";
            var oMaterial = this.getView().byId("idMaterial").getValue();

            var oDataIndiComp = oModel.getProperty("/codigoDetr");
            var oDataIndiAdmi = oModel.getProperty("/listMatDetraccion");

            var oOcion1 = 0;
            var oIndicador = "";
            for (var i = 0; i < oDataIndiAdmi.length; i++) {
                if (oDataIndiAdmi[i].DE_NUM_MATERIAL === oMaterial) {
                    oOcion1 = 1;
                    oIndicador = oDataIndiAdmi[i].NUMTP;
                }
            }
            console.log(oIndicador);

            if (oOcion1 === 1) {
                for (var i = 0; i < oDataIndiComp.length; i++) {
                    if (oDataIndiComp[i].codigo === oIndicador) {
                        oRespuesta = oDataIndiComp[i].monto;
                    }
                }
            } else {
                oRespuesta = "";
            }

            console.log("Respuesta: " + oRespuesta);
            return oRespuesta;
        },

        LogOffPress: function () {
            window.location.replace('./logout');
            //sap.m.URLHelper.redirect("logout.html", false);
            //this.getRouter().navTo("Vista_Login");
        },
        onPress_logout: function () { window.location.replace('./logout'); },

        _onRouteMatched: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);
            this.getView().setBusy(true);

            this.varGlobalContadorIniS = 0;
            this.varGlobalContadorIniE = 0;

            this.getView().byId("productInput").setVisible(false); //MM-20250203

            this.getView().byId("idItem1").setVisible(false);
            this.getView().byId("idItem2").setVisible(false);
            this.getView().byId("idItem3").setVisible(false);
            this.getView().byId("idItem4").setVisible(false);
            this.getView().byId("idItem5").setVisible(false);
            this.getView().byId("idItem6").setVisible(false);
            this.getView().byId("idItem7").setVisible(false);
            this.getView().byId("idItem8").setVisible(false);
            this.getView().byId("idItem9").setVisible(false);
            this.getView().byId("idItem15").setVisible(false);
            this.metTipoDeFechas();

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin");
            var o_ruc_emp = oModel.getProperty("/usuarioRuc");
            console.log(o_ruc_pvr);
            console.log(o_ruc_emp);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                $.ajax({
                    type: "GET",
                    // async: false,
                    url: "/cpbl/getUser.php",
                    headers: {
                        ContentType: 'application/json',
                        Accept: 'application/json',
                        cache: false,
                        'X-CSRF-Token': 'Fetch'
                    },
                    success: function (data, textStatus, request) {
                        var oView = this.getView();
                        var oModel = oView.getModel("myParam");
                        oView.setModel(oModel);

                        window.g_global_opc_pvr_emp = 1;

                        console.log(data);
                        oModel.setProperty("/listTblOdataUsuarioPrincipal", data);

                        console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                        var oListTblOdataUsuarioPrincipal = data;
                        console.log(oListTblOdataUsuarioPrincipal);


                        var v_token = request.getResponseHeader('X-CSRF-Token');
                        console.log('v_token', v_token);
                        this.token = v_token;


                        // Tablas
                        this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                        this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                        this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                        this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                        this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                        this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                        this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                        this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                        this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                        this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                        this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                        this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                        this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                        this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                        this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                        this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                        this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                        this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                        this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                        this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                        this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                        //20250825

                        if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                            oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                            //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                            oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                        }


                        var oModel = this.getView().getModel("myParam");

                        console.log(oModel.getProperty("/usuarioLogin"));
                        //this.getItemVisibles();

                        this.getView().byId("idItem1").setVisible(false);
                        this.getView().byId("idItem2").setVisible(false);
                        this.getView().byId("idItem3").setVisible(false);
                        this.getView().byId("idItem4").setVisible(false);
                        this.getView().byId("idItem5").setVisible(false);
                        this.getView().byId("idItem6").setVisible(false);
                        this.getView().byId("idItem7").setVisible(false);
                        this.getView().byId("idItem8").setVisible(false);
                        this.getView().byId("idItem9").setVisible(false);
                        this.getView().byId("idItem15").setVisible(false);
                        this.getDataRucEmpresa();
                    }.bind(this),
                    error: function (XMLHttpRequest, textStatus, errorThrown) {
                        console.log("Status: " + textStatus);
                        console.log("Error: " + errorThrown);
                        MessageToast.show("Su tiempo de conexión ha caducado, por favor actualice la página");
                        this.getView().setBusy(false);

                    }.bind(this)
                });
            } else {

                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);

                var oListTblOdataUsuarioPrincipal = o_ruc_pvr;
                console.log(oListTblOdataUsuarioPrincipal);

                var v_token = request.getResponseHeader('X-CSRF-Token');
                console.log('v_token', v_token);
                this.token = v_token;


                // Tablas
                this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                //20250825

                if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                    oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                    //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                    oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                }


                var oModel = this.getView().getModel("myParam");

                console.log(oModel.getProperty("/usuarioLogin"));
                //this.getItemVisibles();

                this.getView().byId("idItem1").setVisible(false);
                this.getView().byId("idItem2").setVisible(false);
                this.getView().byId("idItem3").setVisible(false);
                this.getView().byId("idItem4").setVisible(false);
                this.getView().byId("idItem5").setVisible(false);
                this.getView().byId("idItem6").setVisible(false);
                this.getView().byId("idItem7").setVisible(false);
                this.getView().byId("idItem8").setVisible(false);
                this.getView().byId("idItem9").setVisible(false);
                this.getView().byId("idItem15").setVisible(false); //Cambiar a false 20251128

                this.getDataRucEmpresa2(o_ruc_emp);
            }
            //$("#splash-screen").remove();
            //this.showmessagepopover();
        },

        met_ruc_proveedor_seleccionado: function () {

            var oModel = this.getView().getModel("myParam");
            var usuarioRucProv = oModel.getProperty("/usuarioLogin");
            if (usuarioRucProv !== null && usuarioRucProv !== undefined) {
                oModel.setProperty("/usuarioLogin", usuarioRucProv);

                var varListaRucDes = oModel.getProperty("/listaProveedoresRUC");
                for (var i = 0; i < varListaRucDes.length; i++) {
                    if (varListaRucDes[i].codigo === usuarioRucProv) {
                        var varDescripcionDelRuc = varListaRucDes[i].descripcion;
                    }
                }
                oModel.setProperty("/usuarioLoginDescripcionRuc", varDescripcionDelRuc);

            } else {
                usuarioRucProv = "";
                oModel.setProperty("/usuarioLogin", usuarioRucProv);
            }
            this.getItemVisibles();
        },

        showmessagepopover: function () {
            var dialog = new sap.m.Dialog({
                icon: "sap-icon://expense-report",
                title: "Noticia",
                type: "Message",
                state: "Information",
                content: [
                    new sap.ui.layout.VerticalLayout({
                        width: "100%",
                        content: [
                            new sap.m.Image({
                                src: "../img/avisologo2.png",
                                width: "100%"
                            })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: "Cerrar",
                    icon: "sap-icon://decline",
                    press: function () {
                        dialog.close();
                    }
                }),
                afterClose: function () {
                    dialog.destroy();
                }
            });

            dialog.open();
        },

        onAfterRendering: function (oEvent) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);
            this.getView().setBusy(true);

            this.varGlobalContadorIniS = 0;
            this.varGlobalContadorIniE = 0;

            this.getView().byId("idItem1").setVisible(false);
            this.getView().byId("idItem2").setVisible(false);
            this.getView().byId("idItem3").setVisible(false);
            this.getView().byId("idItem4").setVisible(false);
            this.getView().byId("idItem5").setVisible(false);
            this.getView().byId("idItem6").setVisible(false);
            this.getView().byId("idItem7").setVisible(false);
            this.getView().byId("idItem8").setVisible(false);
            this.getView().byId("idItem9").setVisible(false);
            this.getView().byId("idItem15").setVisible(false); //Cambiar a false 20251128
            this.metTipoDeFechas();

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin"); /* QUITAR PARA CLIENTE PRUEBA */
            //var o_ruc_pvr = "99999999999"; /* QUITAR PARA CLIENTE PRUEBA */
            var o_ruc_emp = oModel.getProperty("/usuarioRuc");
            console.log(o_ruc_pvr);
            console.log(o_ruc_emp);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                $.ajax({
                    type: "GET",
                    // async: false,
                    url: "/cpbl/getUser.php",
                    headers: {
                        ContentType: 'application/json',
                        Accept: 'application/json',
                        cache: false,
                        'X-CSRF-Token': 'Fetch'
                    },
                    success: function (data, textStatus, request) {
                        var oView = this.getView();
                        var oModel = oView.getModel("myParam");
                        oView.setModel(oModel);

                        window.g_global_opc_pvr_emp = 1;

                        console.log(data);
                        oModel.setProperty("/listTblOdataUsuarioPrincipal", data);

                        console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                        var oListTblOdataUsuarioPrincipal = data; /* QUITAR PARA CLIENTE PRUEBA */
                        //var oListTblOdataUsuarioPrincipal = "99999999999"; /* QUITAR PARA CLIENTE PRUEBA */
                        console.log(oListTblOdataUsuarioPrincipal);


                        var v_token = request.getResponseHeader('X-CSRF-Token');
                        console.log('v_token', v_token);
                        this.token = v_token;


                        // Tablas
                        this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                        this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                        this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                        this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                        this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                        this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                        this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                        this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                        this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                        this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                        this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                        this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                        this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                        this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                        this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                        this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                        this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                        this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                        this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                        this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                        this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                        if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                            oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                            //this.oGlobalUsuarioAlternativo = oListTblOdataUsuarioPrincipal;
                            oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                            oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                        }


                        var oModel = this.getView().getModel("myParam");

                        console.log(oModel.getProperty("/usuarioLogin"));
                        //this.getItemVisibles();

                        this.getView().byId("idItem1").setVisible(false);
                        this.getView().byId("idItem2").setVisible(false);
                        this.getView().byId("idItem3").setVisible(false);
                        this.getView().byId("idItem4").setVisible(false);
                        this.getView().byId("idItem5").setVisible(false);
                        this.getView().byId("idItem6").setVisible(false);
                        this.getView().byId("idItem7").setVisible(false);
                        this.getView().byId("idItem8").setVisible(false);
                        this.getView().byId("idItem9").setVisible(false);
                        this.getView().byId("idItem15").setVisible(false);

                        this.getDataRucEmpresa();
                    }.bind(this),
                    error: function (XMLHttpRequest, textStatus, errorThrown) {
                        console.log("Status: " + textStatus);
                        console.log("Error: " + errorThrown);
                        MessageToast.show("Su tiempo de conexión ha caducado, por favor actualice la página");
                        this.getView().setBusy(false);

                    }.bind(this)
                });
            } else {

                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);

                var oListTblOdataUsuarioPrincipal = o_ruc_pvr;
                console.log(oListTblOdataUsuarioPrincipal);

                // Tablas
                this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
                this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
                this.varTableT_CEN = oModel.getProperty("/listTablasOData/clistTablasODataT_CEN");
                this.varTableT_CON = oModel.getProperty("/listTablasOData/clistTablasODataT_CON");
                this.varTableT_CON_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CON_DET");
                this.varTableT_CRONOGRAMA = oModel.getProperty("/listTablasOData/clistTablasODataT_CRONOGRAMA");
                this.varTableT_CTR_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_CTR_DET");
                this.varTableT_DOC = oModel.getProperty("/listTablasOData/clistTablasODataT_DOC");
                this.varTableT_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_EMP");
                this.varTableT_FAC = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC");
                this.varTableT_FAC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET");
                this.varTableT_FAC_POS = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS");
                this.varTableT_OC = oModel.getProperty("/listTablasOData/clistTablasODataT_OC");
                this.varTableT_OC_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET");
                this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
                this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
                this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
                this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
                this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
                this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581
                this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION"); //I@MM-01/03/2022-Ticket-2022-581

                if (oModel.getProperty("/listUsuPrincipal/cUsuPrincipal")) {
                    oModel.setProperty("/usuarioLogin", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/usuarioLogin3", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/usuarioLoginAlternativo", oListTblOdataUsuarioPrincipal);
                    oModel.setProperty("/listUsuPrincipal/cUsuPrincipal", false);
                }


                var oModel = this.getView().getModel("myParam");

                console.log(oModel.getProperty("/usuarioLogin"));

                this.getView().byId("idItem1").setVisible(false);
                this.getView().byId("idItem2").setVisible(false);
                this.getView().byId("idItem3").setVisible(false);
                this.getView().byId("idItem4").setVisible(false);
                this.getView().byId("idItem5").setVisible(false);
                this.getView().byId("idItem6").setVisible(false);
                this.getView().byId("idItem7").setVisible(false);
                this.getView().byId("idItem8").setVisible(false);
                this.getView().byId("idItem9").setVisible(false);
                this.getView().byId("idItem15").setVisible(false); //Cambiar a false 20251128

                this.getDataRucEmpresa2(o_ruc_emp);
            }
        },

        metTipoDeFechas: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            var today = new Date();
            var aa = today.getFullYear();

            oModel.setProperty("/oGlobalTipoFechaAnio01", aa);
            console.log(oModel.getProperty("/oGlobalTipoFechaAnio01"));
        },

        getDataRucEmpresa: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
            //oModelJson.read("/T_CENs?$format=json", {
            /*oModelJson.read("/" + this.varTableT_CEN + "?$format=json", {*/
            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                    let tamTabla = data.T_SOC;

                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla.length; i++) {
                        llave = {};
                        llave.descripcion = tamTabla[i].DES_EM;
                        llave.codigo = tamTabla[i].NIF_EM;
                        llave.sociedad = tamTabla[i].SOCIEDAD;
                        vector.push(llave);
                    }
                    vector.sort((a, b) => (a.descripcion > b.descripcion) ? 1 : ((b.descripcion > a.descripcion) ? -1 : 0));
                    oModel.setProperty("/usuarioRuc", vector[0].codigo);
                    oModel.setProperty("/usuarioSociedad", vector[0].sociedad);
                    oModel.setProperty("/listaEmpresasRUC", vector);

                    oModel.setSizeLimit(1000);
                    var idComboTipoDoc = this.getView().byId("idRUC");
                    idComboTipoDoc.getBinding("items").refresh(true);
                    var firstItem = idComboTipoDoc.getItems()[0];
                    idComboTipoDoc.setSelectedItem(firstItem, true);
                    var varRUC = this.getView().byId("idRUC").getSelectedItem();
                    var descripcion = varRUC.getBindingContext("myParam").getObject().descripcion;
                    console.log(varRUC);
                    oModel.setProperty("/usuarioRucDes", descripcion);
                    this.getView().byId("idRUC").setValueState("None");

                    this.getView().byId("idTextoSociedad").setText(vector[0].codigo + " - " + vector[0].descripcion);
                    oModel.setProperty("/textoSociedadVistas", vector[0].codigo + " - " + vector[0].descripcion);

                    $.ajax({
                        type: "GET",
                        url: "/cpdb2/getDM.php?SOC=" + vector[0].sociedad,
                        success: function (response) {
                            const data = JSON.parse(response);
                            console.log(data);

                            var valor = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLoginDescripcionRuc") : data.T_USER[0].DESC_EMP_USR;
                            var valor2 = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLogin") : data.T_USER[0].NIF_EMP_USR;
                            var valor3 = data.T_USER[0].GPO_AUT;
                            var valor4 = data.T_USER[0].ID_USR;
                            var productInput = this.getView().byId("productInputEstan");
                            productInput.setText(valor2 + " - " + valor);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
                            oModel.setProperty("/usuarioLogin", valor2);
                            sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                            oModel.setProperty("/listUsuario", valor2);
                            oModel.setProperty("/listTipoDeUsuario", valor3);
                            oModel.setProperty("/listTipoDeUsuarioID", valor4);

                            this.getDataUser2(data.T_USER);
                            this.getDataResFacReg();

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError)
                        }.bind(this)
                    });

                    this.varGlobalContadorIniS++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                }.bind(this),
                error: function (oError) {
                    this.varGlobalContadorIniE++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                    oModel.setProperty("/listaEmpresasRUC", []);
                    // Mensaje de Alerta de que termino el tiempo de sesión
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                window.location.reload();
                                dialogMensajeSesion.close();
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });
        },

        getDataRucEmpresa2: function (s_ruc_emp) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
            //oModelJson.read("/T_CENs?$format=json", {
            /*oModelJson.read("/" + this.varTableT_CEN + "?$format=json", {*/
            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                    let tamTabla = data.T_SOC;

                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla.length; i++) {
                        llave = {};
                        llave.descripcion = tamTabla[i].DES_EM;
                        llave.codigo = tamTabla[i].NIF_EM;
                        llave.sociedad = tamTabla[i].SOCIEDAD;
                        vector.push(llave);
                    }
                    vector.sort((a, b) => (a.descripcion > b.descripcion) ? 1 : ((b.descripcion > a.descripcion) ? -1 : 0));
                    oModel.setProperty("/usuarioRuc", vector[0].codigo);
                    oModel.setProperty("/usuarioSociedad", vector[0].sociedad);
                    oModel.setProperty("/listaEmpresasRUC", vector);

                    oModel.setSizeLimit(1000);
                    var idComboTipoDoc = this.getView().byId("idRUC");
                    idComboTipoDoc.getBinding("items").refresh(true);
                    var firstItem = idComboTipoDoc.getItems()[0];
                    idComboTipoDoc.setSelectedItem(firstItem, true);
                    var varRUC = this.getView().byId("idRUC").getSelectedItem();
                    var descripcion = varRUC.getBindingContext("myParam").getObject().descripcion;
                    console.log(varRUC);
                    oModel.setProperty("/usuarioRucDes", descripcion);
                    this.getView().byId("idRUC").setValueState("None");

                    this.getView().byId("idTextoSociedad").setText(vector[0].codigo + " - " + vector[0].descripcion);
                    oModel.setProperty("/textoSociedadVistas", vector[0].codigo + " - " + vector[0].descripcion);

                    $.ajax({
                        type: "GET",
                        url: "/cpdb2/getDM.php?SOC=" + vector[0].sociedad,
                        success: function (response) {
                            const data = JSON.parse(response);
                            console.log(data);

                            var valor = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLoginDescripcionRuc") : data.T_USER[0].DESC_EMP_USR;
                            var valor2 = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLogin") : data.T_USER[0].NIF_EMP_USR;
                            var valor3 = data.T_USER[0].GPO_AUT;
                            var valor4 = data.T_USER[0].ID_USR;
                            var productInput = this.getView().byId("productInputEstan");
                            productInput.setText(valor2 + " - " + valor);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
                            oModel.setProperty("/usuarioLogin", valor2);
                            sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                            oModel.setProperty("/listUsuario", valor2);
                            oModel.setProperty("/listTipoDeUsuario", valor3);
                            oModel.setProperty("/listTipoDeUsuarioID", valor4);

                            this.getDataUser2(data.T_USER);
                            this.getDataResFacReg();

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError)
                        }.bind(this)
                    });

                    this.varGlobalContadorIniS++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                }.bind(this),
                error: function (oError) {
                    this.varGlobalContadorIniE++;
                    if ((this.varGlobalContadorIniS + this.varGlobalContadorIniE) === 3) {
                        this.getView().setBusy(false);
                        this.getItemVisibles();
                    }
                    oModel.setProperty("/listaEmpresasRUC", []);
                    // Mensaje de Alerta de que termino el tiempo de sesión
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                //this.getRouter().navTo("Vista_Login");
                                window.location.reload();
                                dialogMensajeSesion.close();
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });


        },

        getUatorizacion: function () {

            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php?SOC=1000",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                url: "/cpdb2/getIng.php?SOC=1000&FecD=2025-06-17&FecH=2025-06-24&EST=X",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                url: "/cpdb2/getProvAdmin.php?SOC=1000",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                url: "/cpdb2/getAdminData.php?SOC=1000",
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });
        },

        getDataUser2: function (s_t_user) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            this.getView().byId("productInput").setVisible(false); //MM-20250203

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/listTipoDeUsuarioID") : "";

            if (o_tipo_de_usuario !== "GADM") {

                const data = s_t_user;
                console.log(data);

                let o_vector = [];
                let o_llave = {};
                data.forEach(reg => {
                    o_llave = {};
                    o_llave.AUTORIZACION = reg.GPO_AUT === "GADM" ? "ADMIN" : "ESTAN";
                    o_llave.EMAIL = "";
                    o_llave.ESTADO = "";
                    o_llave.ESTADOG = "";
                    o_llave.LIFNR = "";
                    o_llave.MONTO_MAXIMO = "";
                    o_llave.NOM_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.DESC_EMP_USR;
                    o_llave.SEC_1 = "";
                    o_llave.SEC_2 = "";
                    o_llave.SEC_3 = "";
                    o_llave.SEC_4 = "";
                    o_llave.SEC_5 = "";
                    o_llave.SEC_6 = "";
                    o_llave.SEC_7 = "";
                    o_llave.SEC_8 = "";
                    o_llave.TIPO_CARGA = "";
                    o_llave.TOLERANCIA = "";
                    o_llave.US_CONTRASENA = "";
                    o_llave.US_CONTRASENA2 = "";
                    o_llave.ID_USR = reg.ID_USR;
                    o_llave.US_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.NIF_EMP_USR;
                    o_vector.push(o_llave);
                });
                console.log(o_vector);

                var oModelJSON = o_vector;
                console.log(oModelJSON);
                var tamTabla = oModelJSON.length;
                var vector = [];
                var llave = {};
                for (var i = 0; i < tamTabla; i++) {
                    llave = {};
                    llave.descripcion = oModelJSON[i].NOM_USUARIO;
                    llave.codigo = oModelJSON[i].US_USUARIO;
                    llave.tipo = oModelJSON[i].AUTORIZACION;
                    llave.ID = oModelJSON[i].ID_USR;
                    vector.push(llave);
                }
                var model = this.getView().getModel();
                model.setSizeLimit(500);
                oModel.setProperty("/listaProveedoresRUC", vector);

                var varTamCodigoRucProv = oModel.getProperty("/listaProveedoresRUC");
                var varTamCodigoRucProvLogin = oModel.getProperty("/usuarioLogin");
                var varTamCodigoRucProvLoginAlter = oModel.getProperty("/usuarioLoginAlternativo");
                var varopcValidarExisteRUC = "N";
                for (var z = 0; z < varTamCodigoRucProv.length; z++) {
                    var varCodiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/codigo");
                    var varAdminiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/descripcion");
                    var varAdminiTipo = oModel.getProperty("/listaProveedoresRUC/" + z + "/tipo");
                    if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ADMIN") {
                        varopcValidarExisteRUC = "S";
                    } else if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ESTAN") {
                        varopcValidarExisteRUC = "N";
                        oModel.setProperty("/usuario_empresa_des", varAdminiProveedor);
                    }
                }
                if (varopcValidarExisteRUC === "S") {

                    var varTamCodigoRucProvLogin1 = "";
                    if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "0") {
                        varTamCodigoRucProvLogin1 = varTamCodigoRucProvLogin;
                    } else if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "1") {
                        varTamCodigoRucProvLogin1 = oModel.getProperty("/listUsuario");
                    }

                    for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                        if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == varTamCodigoRucProvLogin1) {

                            var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                            var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                            var productInput = this.getView().byId("productInput");
                            productInput.setText(valor2 + " - " + valor1);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                        }
                    }

                    this.getView().byId("productInput").setVisible(true);
                    this.getView().byId("idTextoProveedor").setText("Administrador");
                    this.getView().byId("productInputEstan").setVisible(false);
                } else {
                    this.getView().byId("productInput").setVisible(false);
                    this.getView().byId("idTextoProveedor").setText("Proveedor");
                    oModel.setProperty("/listUsuario", oModel.getProperty("/usuarioLogin3"));
                    oModel.setProperty("/usuarioLogin", oModel.getProperty("/usuarioLogin3"));
                    oModel.setProperty("/usuarioLoginDescripcionRuc", oModel.getProperty("/usuario_empresa_des"));
                    for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                        if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == oModel.getProperty("/usuarioLogin3")) {

                            var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                            var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                            oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                            var productInput = this.getView().byId("productInputEstan");
                            productInput.setText(valor2 + " - " + valor1);
                            oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                        }
                    }
                    this.getView().byId("productInputEstan").setVisible(true);
                }


            } else {
                new Promise((resolve, reject) => {
                    $.ajax({
                        type: "GET",
                        async: false,
                        url: "/cpdb2/getProvAdmin.php?SOC=" + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario,
                        success: function (response) {
                            const data = JSON.parse(response).T_USER;
                            console.log(data);

                            let o_vector = [];
                            let o_llave = {};
                            data.forEach(reg => {
                                o_llave = {};
                                o_llave.AUTORIZACION = reg.GPO_AUT === "GADM" ? "ADMIN" : "ESTAN";
                                o_llave.EMAIL = "";
                                o_llave.ESTADO = "";
                                o_llave.ESTADOG = "";
                                o_llave.LIFNR = "";
                                o_llave.MONTO_MAXIMO = "";
                                o_llave.NOM_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.DESC_EMP_USR;
                                o_llave.SEC_1 = "";
                                o_llave.SEC_2 = "";
                                o_llave.SEC_3 = "";
                                o_llave.SEC_4 = "";
                                o_llave.SEC_5 = "";
                                o_llave.SEC_6 = "";
                                o_llave.SEC_7 = "";
                                o_llave.SEC_8 = "";
                                o_llave.TIPO_CARGA = "";
                                o_llave.TOLERANCIA = "";
                                o_llave.US_CONTRASENA = "";
                                o_llave.US_CONTRASENA2 = "";
                                o_llave.ID_USR = reg.ID_USR;
                                o_llave.US_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.NIF_EMP_USR;
                                o_vector.push(o_llave);
                            });
                            console.log(o_vector);

                            var oModelJSON = o_vector;
                            console.log(oModelJSON);
                            var tamTabla = oModelJSON.length;
                            var vector = [];
                            var llave = {};
                            for (var i = 0; i < tamTabla; i++) {
                                llave = {};
                                llave.descripcion = oModelJSON[i].NOM_USUARIO;
                                llave.codigo = oModelJSON[i].US_USUARIO;
                                llave.tipo = oModelJSON[i].AUTORIZACION;
                                llave.ID = oModelJSON[i].ID_USR;
                                vector.push(llave);
                            }
                            var model = this.getView().getModel();
                            model.setSizeLimit(500);
                            oModel.setProperty("/listaProveedoresRUC", vector);

                            var varTamCodigoRucProv = oModel.getProperty("/listaProveedoresRUC");
                            var varTamCodigoRucProvLogin = oModel.getProperty("/usuarioLogin");
                            var varTamCodigoRucProvLoginAlter = oModel.getProperty("/usuarioLoginAlternativo");
                            var varopcValidarExisteRUC = "N";
                            for (var z = 0; z < varTamCodigoRucProv.length; z++) {
                                var varCodiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/codigo");
                                var varAdminiProveedor = oModel.getProperty("/listaProveedoresRUC/" + z + "/descripcion");
                                var varAdminiTipo = oModel.getProperty("/listaProveedoresRUC/" + z + "/tipo");
                                if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ADMIN") {
                                    varopcValidarExisteRUC = "S";
                                } else if (varTamCodigoRucProvLoginAlter === varCodiProveedor && varAdminiTipo === "ESTAN") {
                                    varopcValidarExisteRUC = "N";
                                    oModel.setProperty("/usuario_empresa_des", varAdminiProveedor);
                                }
                            }
                            if (varopcValidarExisteRUC === "S") {

                                var varTamCodigoRucProvLogin1 = "";
                                if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "0") {
                                    varTamCodigoRucProvLogin1 = varTamCodigoRucProvLogin;
                                } else if (oModel.getProperty("/listOpcUsuario/cOpcUsuario") === "1") {
                                    varTamCodigoRucProvLogin1 = oModel.getProperty("/listUsuario");
                                }

                                for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                                    if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == varTamCodigoRucProvLogin1) {

                                        var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                                        var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                                        oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                                        var productInput = this.getView().byId("productInput");
                                        productInput.setText(valor2 + " - " + valor1);
                                        oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                                    }
                                }

                                this.getView().byId("productInput").setVisible(true);
                                this.getView().byId("idTextoProveedor").setText("Administrador");
                                this.getView().byId("productInputEstan").setVisible(false);
                            } else {
                                this.getView().byId("productInput").setVisible(false);
                                this.getView().byId("idTextoProveedor").setText("Proveedor");
                                oModel.setProperty("/listUsuario", oModel.getProperty("/usuarioLogin3"));
                                oModel.setProperty("/usuarioLogin", oModel.getProperty("/usuarioLogin3"));
                                oModel.setProperty("/usuarioLoginDescripcionRuc", oModel.getProperty("/usuario_empresa_des"));
                                for (var k = 0; k < varTamCodigoRucProv.length; k++) {
                                    if (oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo") == oModel.getProperty("/usuarioLogin3")) {

                                        var valor1 = oModel.getProperty("/listaProveedoresRUC/" + k + "/descripcion");
                                        var valor2 = oModel.getProperty("/listaProveedoresRUC/" + k + "/codigo");
                                        oModel.setProperty("/usuarioLoginDescripcionRuc", valor1);

                                        var productInput = this.getView().byId("productInputEstan");
                                        productInput.setText(valor2 + " - " + valor1);
                                        oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor1);
                                    }
                                }
                                this.getView().byId("productInputEstan").setVisible(true);
                            }

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError);
                            oModel.setProperty("/listaProveedoresRUC", []);
                            var dialogMensajeSesion = new sap.m.Dialog({
                                draggable: true,
                                resizable: true,
                                contentWidth: "auto",
                                title: "Mensaje de alerta",
                                content: [
                                    new sap.m.Label({
                                        text: "No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactarse con el área de TI.",
                                        wrapping: true,
                                        width: "100%"
                                    })
                                ],
                                state: "Warning",
                                type: "Message",
                                endButton: new sap.m.Button({
                                    press: function () {
                                        this.getRouter().navTo("Vista_Login");
                                        this.getView().setBusy(true);
                                        window.location.reload();
                                        dialogMensajeSesion.close();
                                        this.getView().setBusy(true);
                                    }.bind(this),
                                    text: "Aceptar"
                                }),
                                afterClose: function () {
                                    dialogMensajeSesion.destroy();
                                },
                                verticalScrolling: false
                            });
                            dialogMensajeSesion.open();
                        }.bind(this)
                    });
                });
            }
        },

        onBeforeRendering: function (oEvent) {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            var o_ruc_pvr = oModel.getProperty("/usuarioLogin");
            console.log(o_ruc_pvr);

            if (window.g_global_opc_pvr_emp === undefined || window.g_global_opc_pvr_emp === "" || window.g_global_opc_pvr_emp === null) {
                console.log('onbeforerendering');
                var oModel = this.getView().getModel("myParam");
                let indicadorMaestro = oModel.getProperty("/indicadorBuscarMaestro");
                if (!indicadorMaestro) {
                    $.ajax({
                        type: "GET",
                        async: false,
                        url: "/cpbl/getUser.php",
                        headers: {
                            ContentType: 'application/json',
                            Accept: 'application/json',
                            cache: false,
                            'X-CSRF-Token': 'Fetch'
                        },
                        success: function (result, textStatus, request) {

                            console.log('result onBeforeRendering'); console.log(result);
                            var v_token = request.getResponseHeader('X-CSRF-Token');
                            console.log('v_token', v_token);
                            this.token = v_token;


                            oModel.setProperty("/token", v_token);
                            oModel.setProperty("/usuario", result);
                            oModel.setProperty("/usuarioLogin", result);

                            // if(result.value[0].email=="pmsap@corpmontana.com" || result.value[0].email=="P000002") { 
                            //     oModel.setProperty("/mandante","110");
                            // }
                            // else {
                            //    oModel.setProperty("/mandante","120");
                            // }

                        }.bind(this),
                        error: function (error) {
                            console.log(error);
                            console.log("Seteando mandante por defecto");
                            //oModel.setProperty("/mandante","110");
                            oModel.setProperty("/token", "E");
                            oModel.setProperty("/usuario", "E");
                        }.bind(this),
                    });
                }
            } else {
                oModel.setProperty("/usuario", o_ruc_pvr);
                oModel.setProperty("/usuarioLogin", o_ruc_pvr);
            }
        },
        onExit: function () {

        },
        getRouter: function () {

            return sap.ui.core.UIComponent.getRouterFor(this);
        },

        changeRucEvt: function (evt) {

            var oModel = this.getView().getModel("myParam");
            var usuarioRuc = "";
            var usuarioRucDes = "";
            var usuarioRucSoc = "";
            var item = evt.getSource().getSelectedItem();
            if (item !== null && item !== undefined) {
                usuarioRuc = item.getKey();
                usuarioRucDes = item.getBindingContext("myParam").getObject();
                usuarioRucSoc = item.getBindingContext("myParam").getObject();
                oModel.setProperty("/usuarioRuc", usuarioRuc);
                oModel.setProperty("/usuarioRucDes", usuarioRucDes.descripcion);
                oModel.setProperty("/usuarioSociedad", usuarioRucSoc.sociedad);
                sap.m.MessageToast.show("Se actualizó el RUC de la empresa : " + usuarioRuc);
                evt.getSource().setValueState("None");
            } else {
                usuarioRuc = "";
                oModel.setProperty("/usuarioRuc", usuarioRuc);
                oModel.setProperty("/usuarioRucDes", usuarioRucDes);
                oModel.setProperty("/usuarioSociedad", usuarioRucSoc);
                sap.m.MessageToast.show("No ha seleccionado ningún RUC de la empresa.");
                evt.getSource().setValueState("Error");
            }
            this.getDataResFacReg();
        },

        changeRucEvtProv: function (evt) {

            var oModel = this.getView().getModel("myParam");
            var usuarioRucProv = "";
            var item = evt.getSource().getSelectedItem();
            if (item !== null && item !== undefined) {
                usuarioRucProv = item.getKey();
                oModel.setProperty("/usuarioLogin", usuarioRucProv);
                sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + usuarioRucProv);
                evt.getSource().setValueState("None");

                var varListaRucDes = oModel.getProperty("/listaProveedoresRUC");
                for (var i = 0; i < varListaRucDes.length; i++) {
                    if (varListaRucDes[i].codigo === usuarioRucProv) {
                        var varDescripcionDelRuc = varListaRucDes[i].descripcion;
                    }
                }
                oModel.setProperty("/usuarioLoginDescripcionRuc", varDescripcionDelRuc);

            } else {
                usuarioRucProv = "";
                oModel.setProperty("/usuarioLogin", usuarioRucProv);
                sap.m.MessageToast.show("No ha seleccionado ningún RUC de proveedor.");
                evt.getSource().setValueState("Error");
            }
            this.getItemVisibles();
        },

        handleValueHelp: function (oEvent) {

            this.inputId = oEvent.getSource().getId();
            var oModel = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(oModel);

            var pressDialog = new sap.m.SelectDialog({
                noDataText: "No existen datos de proveedores",
                title: "Lista de Proveedores",
                search: [this.handleSearch, this],
                confirm: [this.handleClose, this],
                // close: [this.handleClose, this],
                items: {
                    path: "myParam>/listaProveedoresRUC",
                    template: new sap.m.StandardListItem({
                        icon: "sap-icon://building",
                        title: "{myParam>descripcion}",
                        description: "RUC : {myParam>codigo}",
                        type: "Active"
                    })
                }/*,
				beginButton: new sap.m.Button({
					text: "Close",
					type: "Reject",
					press: function () {
						pressDialog.close();
					},
					afterClose: function () {
						pressDialog.destroy();
					}
				})*/
            });
            pressDialog.setModel(oModel);
            this.getView().addDependent(pressDialog);
            pressDialog.open();
        },

        handleSearch: function (oEvt) {

            var sValue = oEvt.getParameter("value");

            var oFilter = new sap.ui.model.Filter({
                filters: [
                    new sap.ui.model.Filter("codigo", sap.ui.model.FilterOperator.Contains, sValue),
                    new sap.ui.model.Filter("descripcion", sap.ui.model.FilterOperator.Contains, sValue)
                ],
                and: false
            });

            var oBinding = oEvt.getSource().getBinding("items");
            oBinding.filter([oFilter], "Application");
        },

        handleClose: function (oEvent) {

            var oModel = this.getView().getModel("myParam");

            var aContexts = oEvent.getParameter("selectedContexts");
            if (aContexts.length) {
                var valor = aContexts.map(function (oContext) {
                    return oContext.getObject().descripcion;
                }).join(", ");
                var valor2 = aContexts.map(function (oContext) {
                    return oContext.getObject().codigo;
                }).join(", ");
                var productInput = this.getView().byId("productInput");
                productInput.setText(valor2 + " - " + valor);
                oModel.setProperty("/usuarioLogin", valor2);
                sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                this.getDataResFacReg();
                this.getItemVisibles();

                oModel.setProperty("/listOpcUsuario/cOpcUsuario", "1");
                oModel.setProperty("/listUsuario", valor2);
            }
            oEvent.getSource().getBinding("items").filter([]);
        },

        btnListaProveedores: function () { //MM-AJUSTES-20240627

            var oView = this.getView();
            if (!this.pDialog_cliente) {
                this.pDialog_cliente = Fragment.load({
                    id: oView.getId(),
                    name: "nsntpp.uisapui5ntppqas.view.fragments.dgDialogAyudaCliente",
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }
            this.pDialog_cliente.then(function (oDialog) {
                oDialog.open();
                this.byId("txt_filtro_proveedor").setValue("");
                this.f_filtra_ayuda_busqueda_proveedor_inicio("");
            }.bind(this));
        },

        f_filtra_ayuda_busqueda_proveedor_inicio: function (s_cod) { //MM-AJUSTES-20240923

            var sValue = s_cod;

            var oFilter = new sap.ui.model.Filter({
                filters: [
                    new sap.ui.model.Filter("codigo", sap.ui.model.FilterOperator.Contains, sValue),
                    new sap.ui.model.Filter("descripcion", sap.ui.model.FilterOperator.Contains, sValue)
                ],
                and: false
            });

            this.byId("list_proveedor").getBinding("items").filter([oFilter]);
        },

        f_filtra_ayuda_busqueda_proveedor: function (oEvt) { //MM-AJUSTES-20240923

            var sValue = oEvt.getParameter("value");

            var oFilter = new sap.ui.model.Filter({
                filters: [
                    new sap.ui.model.Filter("codigo", sap.ui.model.FilterOperator.Contains, sValue),
                    new sap.ui.model.Filter("descripcion", sap.ui.model.FilterOperator.Contains, sValue)
                ],
                and: false
            });

            this.byId("list_proveedor").getBinding("items").filter([oFilter]);
        },

        fun_buscar_id_proveedor: function (s_usu) {

            var oModel = this.getView().getModel("myParam");

            let o_data = oModel.getProperty("/listaProveedoresRUC");
            let o_respuesta = "";

            o_data.forEach(reg => {
                if (reg.codigo === s_usu) {
                    o_respuesta = reg.ID;
                }
            });

            return o_respuesta;
        },

        f_acepta_ayuda_busqueda_proveedor: function () { //MM-AJUSTES-20240923

            if (this.byId("list_proveedor").getSelectedItem() == undefined) {
                sap.m.MessageToast.show("Es necesario que seleccione un proveedor");
                return;
            }
            else {
                var oModel = this.getView().getModel("myParam");

                console.log('asfa');
                console.log(this.byId("list_proveedor").getSelectedItem());
                var v_codigo_cliente = this.byId("list_proveedor").getSelectedItem().getProperty("title");
                var v_descripcion_cliente = this.byId("list_proveedor").getSelectedItem().getProperty("description");

                console.log('v_codigo_cliente');
                console.log(v_codigo_cliente);
                console.log('v_descripcion_cliente');
                console.log(v_descripcion_cliente);

                var valor = v_descripcion_cliente;
                var valor2 = v_codigo_cliente;
                var productInput = this.getView().byId("productInput");
                productInput.setText(valor2 + " - " + valor); //MM-20250203
                oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
                oModel.setProperty("/usuarioLogin", valor2);
                oModel.setProperty("/usuarioLoginID", this.fun_buscar_id_proveedor(valor2));
                sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                this.getDataResFacReg();
                this.getItemVisibles();

                oModel.setProperty("/listOpcUsuario/cOpcUsuario", "1");
                oModel.setProperty("/listUsuario", valor2);

                this.getView().byId("dialog_table_proveedor").close();
                console.log("cerrado destruido");
            }
        },

        f_cierra_dialog_proveedor: function () { //MM-AJUSTES-20240923

            this.getView().byId("dialog_table_proveedor").close();
            console.log("cerrado destruido");
        },

        btnListaSociedades: function () { //MM-AJUSTES-20240627

            var oView = this.getView();
            if (!this.pDialog_sociedad) {
                this.pDialog_sociedad = Fragment.load({
                    id: oView.getId(),
                    name: "nsntpp.uisapui5ntppqas.view.fragments.dgDialogAyudaSociedad",
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }
            this.pDialog_sociedad.then(function (oDialog) {
                oDialog.open();
                this.byId("txt_filtro_sociedad").setValue("");
                this.f_filtra_ayuda_busqueda_sociedad_inicio("");
            }.bind(this));
        },

        f_filtra_ayuda_busqueda_sociedad_inicio: function (s_cod) { //MM-AJUSTES-20240923

            var sValue = s_cod;

            var oFilter = new sap.ui.model.Filter({
                filters: [
                    new sap.ui.model.Filter("codigo", sap.ui.model.FilterOperator.Contains, sValue),
                    new sap.ui.model.Filter("descripcion", sap.ui.model.FilterOperator.Contains, sValue)
                ],
                and: false
            });

            this.byId("list_sociedad").getBinding("items").filter([oFilter]);
        },

        f_filtra_ayuda_busqueda_sociedad: function (oEvt) { //MM-AJUSTES-20240923

            var sValue = oEvt.getParameter("value");

            var oFilter = new sap.ui.model.Filter({
                filters: [
                    new sap.ui.model.Filter("codigo", sap.ui.model.FilterOperator.Contains, sValue),
                    new sap.ui.model.Filter("descripcion", sap.ui.model.FilterOperator.Contains, sValue)
                ],
                and: false
            });

            this.byId("list_sociedad").getBinding("items").filter([oFilter]);
        },

        f_acepta_ayuda_busqueda_sociedad: function () { //MM-AJUSTES-20240923

            if (this.byId("list_sociedad").getSelectedItem() == undefined) {
                sap.m.MessageToast.show("Es necesario que seleccione un proveedor");
                return;
            }
            else {
                var oModel = this.getView().getModel("myParam");

                console.log('asfa');
                console.log(this.byId("list_sociedad").getSelectedItem());
                var v_codigo_sociedad = this.byId("list_sociedad").getSelectedItem().getProperty("title");
                var v_descripcion_sociedad = this.byId("list_sociedad").getSelectedItem().getProperty("description");

                console.log('v_codigo_cliente');
                console.log(v_codigo_sociedad);
                console.log('v_descripcion_cliente');
                console.log(v_descripcion_sociedad);

                var varNumFactura = v_descripcion_sociedad;
                var varProductstxt = "";
                var vectorProductstxt = [];
                var llaveProductstxt = {};
                for (var k = 0; k < varNumFactura.length; k++) {
                    if (varNumFactura.substring(k, k + 1) !== "-") {
                        varProductstxt = varProductstxt + varNumFactura.substring(k, k + 1);
                    }
                    if (varNumFactura.substring(k, k + 1) === "-" || k === varNumFactura.length - 1) {
                        llaveProductstxt = {};
                        llaveProductstxt.Dato = varProductstxt;
                        vectorProductstxt.push(llaveProductstxt);
                        varProductstxt = "";
                    }
                }

                let o_ruc_sociedad = v_codigo_sociedad;
                let o_sociedad = vectorProductstxt[0].Dato.trim();
                let o_descripcion = vectorProductstxt[1].Dato.trim();

                var productInput = this.getView().byId("idTextoSociedad");
                productInput.setText(o_ruc_sociedad + " - " + o_descripcion); //MM-20250203
                oModel.setProperty("/textoSociedadVistas", o_ruc_sociedad + " - " + o_descripcion);

                $.ajax({
                    type: "GET",
                    url: "/cpdb2/getDM.php?SOC=" + o_sociedad,
                    success: function (response) {
                        const data = JSON.parse(response);
                        console.log(data);

                        var valor = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLoginDescripcionRuc") : data.T_USER[0].DESC_EMP_USR;
                        var valor2 = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLogin") : data.T_USER[0].NIF_EMP_USR;
                        var valor3 = data.T_USER[0].GPO_AUT;
                        var valor4 = data.T_USER[0].ID_USR;
                        var productInput = this.getView().byId("productInputEstan");
                        productInput.setText(valor2 + " - " + valor);
                        oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
                        oModel.setProperty("/usuarioLogin", valor2);
                        sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                        oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                        oModel.setProperty("/listUsuario", valor2);
                        oModel.setProperty("/listTipoDeUsuario", valor3);
                        oModel.setProperty("/listTipoDeUsuarioID", valor4);

                    }.bind(this),
                    error: function (oError) {
                        console.log(oError)
                    }.bind(this)
                });

                if (o_ruc_sociedad !== "" && o_ruc_sociedad !== null && o_ruc_sociedad !== undefined) {
                    oModel.setProperty("/usuarioRuc", o_ruc_sociedad);
                    oModel.setProperty("/usuarioRucDes", o_descripcion);
                    oModel.setProperty("/usuarioSociedad", o_sociedad);
                    sap.m.MessageToast.show("Se actualizó el RUC de la empresa : " + o_ruc_sociedad);
                } else {
                    oModel.setProperty("/usuarioRuc", "");
                    oModel.setProperty("/usuarioRucDes", "");
                    oModel.setProperty("/usuarioSociedad", "");
                    sap.m.MessageToast.show("No ha seleccionado ningún RUC de la empresa.");
                }
                this.getDataResFacReg();

                this.getView().byId("dialog_table_sociedad").close();
                console.log("cerrado destruido");
            }
        },

        btnPressStandardListItemSociedad: function (oEvt) {
            var objeto = oEvt.getSource().getBindingContext().getObject();
            console.log(objeto)
        },

        f_cierra_dialog_sociedad: function () { //MM-AJUSTES-20240923

            this.getView().byId("dialog_table_sociedad").close();
            console.log("cerrado destruido");
        },

        btnItemSin: function () {
            var dialog = new sap.m.Dialog({
                icon: "sap-icon://batch-payments",
                title: "Registro factura por Misceláneos",
                type: "Message",
                state: "Information",
                content: [
                    new sap.ui.layout.VerticalLayout({
                        width: "100%",
                        content: [
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Text({
                                        text: "¿De qué forma quiere realizar dicho procedimiento?",
                                        width: "100%"
                                    })
                                ]
                            }),
                            new sap.m.Button({
                                text: "Carga XML",
                                icon: "sap-icon://upload",
                                width: "100%",
                                type: "Transparent",
                                press: function () {
                                    this.getRouter().navTo("Vista_Registro_Factura_Sin_Vale");
                                    dialog.close();
                                }.bind(this)
                            }),
                            new sap.m.Button({
                                text: "Manual",
                                icon: "sap-icon://keyboard-and-mouse",
                                width: "100%",
                                type: "Transparent",
                                press: function () {
                                    this.getRouter().navTo("Vista_Registro_Factura_Manual");
                                    dialog.close();
                                }.bind(this)
                            })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: "Cerrar",
                    icon: "sap-icon://decline",
                    press: function () {
                        dialog.close();
                    }
                }),
                afterClose: function () {
                    dialog.destroy();
                }
            });

            dialog.open();

        },
        btnItemFac: function () {
            var dialog = new sap.m.Dialog({
                icon: "sap-icon://expense-report",
                title: "Registro de factura",
                type: "Message",
                state: "Information",
                content: [
                    new sap.ui.layout.VerticalLayout({
                        width: "100%",
                        content: [
                            new sap.m.Toolbar({
                                width: "100%",
                                content: [
                                    new sap.m.Text({
                                        text: "¿De qué forma quiere realizar dicho procedimiento?",
                                        width: "100%"
                                    })
                                ]
                            }),
                            new sap.m.Button({
                                text: "Carga XML",
                                icon: "sap-icon://upload",
                                width: "100%",
                                type: "Transparent",
                                press: function () {
                                    this.getRouter().navTo("Vista_Registro_Factura");
                                    dialog.close();
                                }.bind(this)
                            }),
                            new sap.m.Button({
                                text: "Manual",
                                icon: "sap-icon://keyboard-and-mouse",
                                width: "100%",
                                type: "Transparent",
                                press: function () {
                                    this.getRouter().navTo("Vista_Registro_Factura_Manual");
                                    dialog.close();
                                }.bind(this)
                            })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: "Cerrar",
                    icon: "sap-icon://decline",
                    press: function () {
                        dialog.close();
                    }
                }),
                afterClose: function () {
                    dialog.destroy();
                }
            });

            dialog.open();

        },

        btnItemFacNew: function () {

            var oModel = this.getView().getModel("myParam");

            if (oModel.getProperty("/textoProveedorVistas") === "null - null") {
                var dialog = new sap.m.Dialog({
                    title: "Mensaje",
                    type: "Message",
                    state: "Warning",
                    content: [
                        new sap.m.Text({
                            text: "Debe seleccionar un proveedor",
                            width: "100%"
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        icon: "sap-icon://accept",
                        press: function () {
                            dialog.close();
                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });

                dialog.open();
                return;
            }

            this.getRouter().navTo("Vista_Registro_Factura");

            $("#splash-screen").remove();
        },
        btnItemSinNew: function () {

            var oModel = this.getView().getModel("myParam");

            if (oModel.getProperty("/textoProveedorVistas") === "null - null") {
                var dialog = new sap.m.Dialog({
                    title: "Mensaje",
                    type: "Message",
                    state: "Warning",
                    content: [
                        new sap.m.Text({
                            text: "Debe seleccionar un proveedor",
                            width: "100%"
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        icon: "sap-icon://accept",
                        press: function () {
                            dialog.close();
                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });

                dialog.open();
                return;
            }

            this.getRouter().navTo("Vista_Registro_Factura_Sin_Vale");
        },
        btnItem1: function () {

            this.getRouter().navTo("Vista_Orden_Compra");
        },

        btnItem2: function () {

            var oModel = this.getView().getModel("myParam");

            if (oModel.getProperty("/textoProveedorVistas") === "null - null") {
                var dialog = new sap.m.Dialog({
                    title: "Mensaje",
                    type: "Message",
                    state: "Warning",
                    content: [
                        new sap.m.Text({
                            text: "Debe seleccionar un proveedor",
                            width: "100%"
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        icon: "sap-icon://accept",
                        press: function () {
                            dialog.close();
                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });

                dialog.open();
                return;
            }

            this.getRouter().navTo("Vista_Reporte_Factura");
        },

        btnItemConsignacion: function () {
            this.getRouter().navTo("Vista_Registro_Consignacion");
        },

        btnItemDevSinPedido: function () {

            var oModel = this.getView().getModel("myParam");
            this.getRouter().navTo("Vista_Registro_PedConDev");

            var o_usu_emp = oModel.getProperty("/usuarioRuc");

            /* if (o_usu_emp.length === 11) {
                this.getRouter().navTo("Vista_Registro_PedConDev");
            } else {
                this.getRouter().navTo("Vista_Registro_PedConDev_E");
            } */
        },

        btnItemReporConsignacion: function () {
            this.getRouter().navTo("Vista_Reporte_Consiganciones");
        },

        btnItemContratista: function () {
            //this.btnDialogMensajeApliNotFound();
            this.getRouter().navTo("Vista_Registro_Contratista");
        },

        btnItemAdmiUsuarios: function () {
            //this.btnDialogMensajeApliNotFound();
            this.getRouter().navTo("Vista_Administrador_Usuarios");
        },
        btnItemMonitor: function () {
            //this.btnDialogMensajeApliNotFound();
            this.getRouter().navTo("Vista_Monitor");
        },


        btnItemPedConDevo: function () {

            var oModel = this.getView().getModel("myParam");

            var o_usu_emp = oModel.getProperty("/usuarioRuc");
            this.getRouter().navTo("Vista_Registro_PedConDev");

            /* if (o_usu_emp.length === 11) {
                this.getRouter().navTo("Vista_Registro_PedConDev");
            } else {
                this.getRouter().navTo("Vista_Registro_PedConDev_E");
            } */
        },

        btnItem10: function () {

            var oModel = this.getView().getModel("myParam");

            if (oModel.getProperty("/textoProveedorVistas") === "null - null") {
                var dialog = new sap.m.Dialog({
                    title: "Mensaje",
                    type: "Message",
                    state: "Warning",
                    content: [
                        new sap.m.Text({
                            text: "Debe seleccionar un proveedor",
                            width: "100%"
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        icon: "sap-icon://accept",
                        press: function () {
                            dialog.close();
                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });

                dialog.open();
                return;
            }

            this.getRouter().navTo("Vista_Reporte_Fac_Registradas");
        },

        btnItemVale: function () {

            var oModel = this.getView().getModel("myParam");

            if (oModel.getProperty("/textoProveedorVistas") === "null - null") {
                var dialog = new sap.m.Dialog({
                    title: "Mensaje",
                    type: "Message",
                    state: "Warning",
                    content: [
                        new sap.m.Text({
                            text: "Debe seleccionar un proveedor",
                            width: "100%"
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        icon: "sap-icon://accept",
                        press: function () {
                            dialog.close();
                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });

                dialog.open();
                return;
            }

            this.getRouter().navTo("Vista_Reporte_Vale");
        },

        btnItemPedido: function () {

            var oModel = this.getView().getModel("myParam");

            if (oModel.getProperty("/textoProveedorVistas") === "null - null") {
                var dialog = new sap.m.Dialog({
                    title: "Mensaje",
                    type: "Message",
                    state: "Warning",
                    content: [
                        new sap.m.Text({
                            text: "Debe seleccionar un proveedor",
                            width: "100%"
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        icon: "sap-icon://accept",
                        press: function () {
                            dialog.close();
                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });

                dialog.open();
                return;
            }

            this.getRouter().navTo("Vista_Reporte_Pedido");
        },

        btnEditar: function (evt) {

            var oTileContainer = this.byId("idContainer");
            var newValue = !oTileContainer.getEditable();
            oTileContainer.setEditable(newValue);
            evt.getSource().setText(newValue ? "Guardar" : "Editar");
        },

        btnDialogMensajeApliNotFound: function () {

            var dialog = new sap.m.Dialog({
                icon: "sap-icon://expense-report",
                title: "Mensaje",
                type: "Message",
                state: "Information",
                content: [
                    new sap.m.Text({
                        text: "Este Item esta en Desarrollo",
                        width: "100%"
                    })
                ],
                beginButton: new sap.m.Button({
                    text: "Aceptar",
                    icon: "sap-icon://accept",
                    press: function () {
                        dialog.close();
                    }
                }),
                afterClose: function () {
                    dialog.destroy();
                }
            });

            dialog.open();
        },

        getItemVisibles: function () {
            console.log("getItemVisibles");

            // Llamar modelo
            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var varUsuario = oModel.getProperty("/usuarioLogin");
            var usuarioReal = oModel.getProperty("/usuarioReal");
            var tipoDeUsuario = oModel.getProperty("/tipoDeUsuario");
            console.log(varUsuario);
            console.log(usuarioReal);
            console.log(usuarioReal);
            console.log(tipoDeUsuario);

            this.getView().byId("idItem1").setVisible(false);
            this.getView().byId("idItem2").setVisible(false);
            this.getView().byId("idItem10").setVisible(false);
            this.getView().byId("idItem7").setVisible(false);
            this.getView().byId("idItem11").setVisible(false);
            this.getView().byId("idItem9").setVisible(false);
            this.getView().byId("idItem15").setVisible(false);
            //this.getView().byId("idItem14").setVisible(false);

            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php?SOC=" + oModel.getProperty("/usuarioSociedad"),
                success: function (response) {
                    const data = JSON.parse(response);
                    console.log(data);
                    let o_list_t_aut = data.T_AUT;

                    o_list_t_aut.forEach(reg => {
                        if (reg.FUNCAPP === "APP_IngrByS") {
                            this.getView().byId("idItem1").setVisible(true);
                        }
                        if (reg.FUNCAPP === "APP_RegComp") {
                            this.getView().byId("idItem2").setVisible(true);
                            /* 
                            this.getView().byId("idItem6").setVisible(true); */
                        }
                        if (reg.FUNCAPP === "APP_EstCta") {
                            this.getView().byId("idItem10").setVisible(true);
                        }
                        if (reg.FUNCAPP === "APP_RepComp") {
                            this.getView().byId("idItem7").setVisible(true);
                            this.getView().byId("idItem11").setVisible(true);
                        }
                        if (reg.FUNCAPP === "APP_ProcAdq") {
                            /* this.getView().byId("idItem12").setVisible(true); */
                        }
                        if (reg.FUNCAPP === "APP_AdminUsr") {
                            this.getView().byId("idItem9").setVisible(true);
                        }
                        if (reg.FUNCAPP === "APP_VistMon") {
                            this.getView().byId("idItem15").setVisible(true); 
                        }                          
                    });
                    //this.getView().byId("idItem14").setVisible(true);

                    var valor = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLoginDescripcionRuc") : data.T_USER[0].DESC_EMP_USR;
                    var valor2 = data.T_USER[0].GPO_AUT === "GADM" ? oModel.getProperty("/usuarioLogin") : data.T_USER[0].NIF_EMP_USR;
                    var valor3 = data.T_USER[0].GPO_AUT;
                    var valor4 = data.T_USER[0].ID_USR;
                    var productInput = this.getView().byId("productInputEstan");
                    productInput.setText(valor2 + " - " + valor);
                    oModel.setProperty("/textoProveedorVistas", valor2 + " - " + valor);
                    oModel.setProperty("/usuarioLogin", valor2);
                    oModel.setProperty("/usuarioLoginID", this.fun_buscar_id_proveedor(valor2));
                    sap.m.MessageToast.show("Se actualizó el RUC del proveedor : " + valor2);
                    oModel.setProperty("/usuarioLoginDescripcionRuc", valor);
                    oModel.setProperty("/listUsuario", valor2);
                    oModel.setProperty("/listTipoDeUsuario", valor3);
                    oModel.setProperty("/listTipoDeUsuarioID", valor4);

                }.bind(this),
                error: function (oError) {
                    var dialogMensajeSesion = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "auto",
                        title: "Mensaje de alerta",
                        content: [
                            new sap.m.Label({
                                text: "Se concluyo la sesión o no tiene acceso a internet.",
                                wrapping: true,
                                width: "100%"
                            })
                        ],
                        state: "Warning",
                        type: "Message",
                        endButton: new sap.m.Button({
                            press: function () {
                                window.location.reload();
                                dialogMensajeSesion.close();
                            }.bind(this),
                            text: "Aceptar"
                        }),
                        afterClose: function () {
                            dialogMensajeSesion.destroy();
                        },
                        verticalScrolling: false
                    });
                    dialogMensajeSesion.open();
                }.bind(this)
            });
        },

        getDataResFacReg: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            var varUsuario = oModel.getProperty("/usuarioLogin"); //MM-AJUSTES-20250917
            var varRUC = oModel.getProperty("/usuarioRuc"); //MM-AJUSTES-20250917

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/listTipoDeUsuarioID") : "";

            var oModelM = this.getView().getModel("myParam");
            $.ajax({ //MM-AJUSTES-20250603
                type: "GET",
                cache: false,
                url: "/cpdb2/getReg.php?SOC=" + oModelM.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario,
                success: function (response) {
                    let data = JSON.parse(response).T_DOC;
                    console.log(data);

                    data = data.filter(item => //MM-AJUSTES-20250917
                        item.NIF_EM === varRUC && item.NIF_EMP_USR === varUsuario
                    );

                    //Reporte de factura
                    this.getView().byId("idItem7Registro").setValue(data.length);
                    this.getView().byId("idItem7Registro").setValueColor("Good");

                    this.getView().setBusy(false);
                    this.getItemVisibles();

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                    this.getView().setBusy(false);
                    this.getItemVisibles();
                }.bind(this)
            });
        }
    });
});