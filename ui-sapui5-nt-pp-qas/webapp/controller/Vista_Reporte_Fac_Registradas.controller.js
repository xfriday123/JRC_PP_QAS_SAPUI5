sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    'sap/ui/export/Spreadsheet',
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/core/BusyIndicator"
], function (Controller, Export, ExportTypeCSV, Spreadsheet, MessageBox, MessageToast, BusyIndicator) {
    "use strict";

    return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Reporte_Fac_Registradas", {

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
        onInit: function () {

            var oView = this.getView();

            this.getRouter().getRoute("Vista_Reporte_Fac_Registradas").attachMatched(this._onRouteMatched, this);
            //this.getView().byId("idTableResFacReg").setSelectionMode("None");
            //this.getView().byId("idTableResFacReg").setSelectionBehavior("RowOnly");
            //this.getView().addStyleClass("sapUiSizeCompact");
            //this.getView().byId("idNavMenu").addStyleClass("miIconoBlanco");
            this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
            this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");

            //var oProductNameColumn = oView.byId("sortFecPreReg");
            //oView.byId("idTableResFacReg").sort("sortFecPreReg", new sap.ui.model.Sorter("sortFecPreReg", true));
            //new sap.ui.model.Sorter("sortFecPreReg", true);

            /*var SORTKEY = "sortFecPreReg";
            var DESCENDING = true;
            var GROUP = false;
            var oList = this.getView().byId("idTableResFacReg");
            var oBinding = oList.getBinding("rows");
            var aSorter = [];
            // you may use foo.bar.CustomSorter instead:
            //aSorter.push(new sap.ui.model.Sorter(SORTKEY, DESCENDING, GROUP));
            aSorter = new sap.ui.model.Sorter(SORTKEY, DESCENDING, GROUP));
            oBinding.sort(aSorter);*/
        },

        metObtenerUsuarioPrincipal: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            this.oWebServiceURl = oModel.getProperty("/listUrlWeservice/wsClientes");//I@GM-28/10/2021-Ticket-2021-CCC

            var token = {
                "csrfToken": ""
            };

            var oToken = new sap.ui.model.json.JSONModel(token);
            sap.ui.getCore().setModel(oToken, 'oToken');
            var tokenModel = sap.ui.getCore().getModel("oToken").getData();

            console.log("Token2", tokenModel);

            console.log(this.varTableURL);
            console.log(this.varTableT_USER);
            /* $.ajax({
                type: "GET",
                // async: false,
                //url: "cpbl/browse/obtUser",
                url: this.varTableURL + "/" + this.varTableT_USER + "?$format=json",
                headers: {
                    ContentType: 'application/json',
                    Accept: 'application/json',
                    cache: false,
                    'X-CSRF-Token': 'Fetch'
                },
                success: function (data, textStatus, request) {
                    console.log(data);
                    console.log(textStatus);
                    console.log(request);
                    oModel.setProperty("/listTblOdataUsuarioPrincipal", data.value);

                    console.log(oModel.getProperty("/listTblOdataUsuarioPrincipal"));
                    var oListTblOdataUsuarioPrincipal = oModel.getProperty("/listTblOdataUsuarioPrincipal/0/Resp/id");
                    console.log(oListTblOdataUsuarioPrincipal);
                    this.oGlobalCodUsusarioPrincipal = oListTblOdataUsuarioPrincipal;
                    oModel.setProperty("/varUsuarioPrincipalPalicativo", this.oGlobalCodUsusarioPrincipal);                       
                    // this.getView().byId("idUserPrincipal").setText(oListTblOdataUsuarioPrincipal);//D@OH-18/10/2021-
                    //this.crearModeloPerfilUsuario(this.oGlobalCodUsusarioPrincipal);//I@GM-28/10/2021-Ticket-2021-CCC
                    //this.onUsuarioSelect2(oListTblOdataUsuarioPrincipal);//D@GM-28/10/2021-Ticket-2021-CCC
                    

                 

                    //this.funOdataTablaImportarSelectClente();
                    tokenModel["csrfToken"] = request.getResponseHeader('X-CSRF-Token');
                    this.token = tokenModel["csrfToken"];

                    oModel.setProperty("/varUsuarioPrincipalTokken", tokenModel["csrfToken"]);
                    console.log(oModel.getProperty("/varUsuarioPrincipalTokken"));
                    console.log(this.token);
                    //this.metObtenerWebservice(); // I@OH

                 

                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log("LLENA USUARIO GLOBAL");
                    //INI SOLO DEBUG
                    // this.oGlobalCodUsusarioPrincipal = "oherrera@rivercon.com";
                    // this.getView().byId("idUserPrincipal").setText("oherrera@rivercon.com");
                    // this.onUsuarioSelect2("oherrera@rivercon.com");
                    // oModel.setProperty("/varUsuarioPrincipalPalicativo", this.oGlobalCodUsusarioPrincipal);
                    // this.funOdataTablaImportarSelectClente();
                    //FIN

                }.bind(this)
            }); */
        },

        _onRouteMatched: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            this.getView().byId("idTextoSociedad").setText(oModel.getProperty("/textoSociedadVistas"));
            this.getView().byId("productInput").setText(oModel.getProperty("/textoProveedorVistas"));
            this.getView().byId("productInputEstan").setText(oModel.getProperty("/textoProveedorVistas"));
            console.log(oModel.getProperty("/listTipoDeUsuario"))
            console.log(oModel.getProperty("/listTipoDeUsuarioID"))
            console.log(oModel.getProperty("/usuarioLoginID"))

            oModel.setProperty("/listResFacReg", []);

            // var comboTipo = this.getView().byId("idTipoCarga");
            // comboTipo.getBinding("items").refresh(true);
            // var firstItem = comboTipo.getItems()[0];
            // comboTipo.setSelectedItem(firstItem, true);
            // this.getView().byId("idTipoCarga").setValueState("None");


            this.varRucDeLaEmpresa = oModel.getProperty("/usuarioRuc");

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
            this.varTableT_SERVICIOS = oModel.getProperty("/listTablasOData/clistTablasODataT_SERVICIOS");

            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModelOData.read("/" + this.varTableT_SERVICIOS + "?$format=json", {*/
            /* $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_SERVICIOS + "?$format=json",
                success: function (response) {
                    var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                    var tamTabla = oModelJSON.getData().length;
                    for (var i = 0; i < tamTabla; i++) {
                        if (oModelJSON.getData()[i].SERVICIO === "Validacion_reporte01") {
                            var valorServicio = parseInt(oModelJSON.getData()[i].CAMPO1.toString());
                            var d = new Date();
                            d.setDate(d.getDate() - valorServicio);
                            this.getView().byId("idFecEmision").setDateValue(d);
                            this.getView().byId("idFecPago").setDateValue(new Date());
                            this.getDataResFacReg2();
                        }
                    }
                }.bind(this),
                error: function (oError) {
                    this.getView().byId("idFecEmision").setDateValue(new Date());
                    this.getView().byId("idFecPago").setDateValue(new Date());
                    this.getDataResFacReg2();
                }.bind(this)
            }); */
            this.getView().byId("idFecEmision").setDateValue(new Date());
            this.getView().byId("idFecPago").setDateValue(new Date());
            this.getDataResFacReg2();
        },

        onAfterRendering: function () {


            var oModel = this.getView().getModel("myParam");
            this.token = oModel.getProperty("/token");
            console.log("this.token");
            console.log(this.token);

            oModel.setProperty("/listResFacReg", []);

            oModel.setProperty("/usuarioLogin", oModel.getProperty("/listUsuario"));
            console.log(oModel.getProperty("/usuarioLogin"));

            // var comboTipo = this.getView().byId("idTipoCarga");
            // comboTipo.getBinding("items").refresh(true);
            // var firstItem = comboTipo.getItems()[0];
            // comboTipo.setSelectedItem(firstItem, true);
            // this.getView().byId("idTipoCarga").setValueState("None");


            this.varRucDeLaEmpresa = oModel.getProperty("/usuarioRuc");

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
            this.varTableT_SERVICIOS = oModel.getProperty("/listTablasOData/clistTablasODataT_SERVICIOS");

            //this.metObtenerUsuarioPrincipal();

            //this.getDataResFacReg();

            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);
            /*oModelOData.read("/" + this.varTableT_SERVICIOS + "?$format=json", {*/
            /* $.ajax({
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_SERVICIOS + "?$format=json",
                success: function (response) {
                    var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                    var tamTabla = oModelJSON.getData().length;
                    for (var i = 0; i < tamTabla; i++) {
                        if (oModelJSON.getData()[i].SERVICIO === "Validacion_reporte01") {
                            var valorServicio = parseInt(oModelJSON.getData()[i].CAMPO1.toString());
                            var d = new Date();
                            d.setDate(d.getDate() - valorServicio);
                            this.getView().byId("idFecEmision").setDateValue(d);
                            this.getView().byId("idFecPago").setDateValue(new Date());
                            this.getDataResFacReg2();
                        }
                    }
                }.bind(this),
                error: function (oError) {
                    this.getView().byId("idFecEmision").setDateValue(new Date());
                    this.getView().byId("idFecPago").setDateValue(new Date());
                    this.getDataResFacReg2();
                }.bind(this)
            }); */
            this.getView().byId("idFecEmision").setDateValue(new Date());
            this.getView().byId("idFecPago").setDateValue(new Date());
            this.getDataResFacReg2();
        },

        btnInicio: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
        },

        btnRegresarMenu: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
        },

        getRouter: function () {

            return sap.ui.core.UIComponent.getRouterFor(this);
        },

        fun_separar_fecha_hora: function (s_fecha_hora) {

            var varNumFactura = s_fecha_hora;
            var varProductstxt = "";
            var vectorProductstxt = [];
            var llaveProductstxt = {};
            for (var k = 0; k < varNumFactura.length; k++) {
                if (varNumFactura.substring(k, k + 1) !== " ") {
                    varProductstxt = varProductstxt + varNumFactura.substring(k, k + 1);
                }
                if (varNumFactura.substring(k, k + 1) === " " || k === varNumFactura.length - 1) {
                    llaveProductstxt = {};
                    llaveProductstxt.Dato = varProductstxt;
                    vectorProductstxt.push(llaveProductstxt);
                    varProductstxt = "";
                }
            }

            return vectorProductstxt;
        },

        getDataResFacReg: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);
            this.getView().byId("idTableResFacReg").setBusy(true);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);

            var varUsuario = oModel.getProperty("/usuarioLogin");
            var varRUC = oModel.getProperty("/usuarioRuc");
            var allFilters = [];
            var sorters = [];
            var filter;
            var sorter;
            filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
            allFilters.push(filter);
            filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
            allFilters.push(filter);

            sorter = new sap.ui.model.Sorter("FEC_PAGO", true);
            sorters.push(sorter);

            // PARAMETRO SOLO PARA ADMIN
            var oModelM = this.getView().getModel("myParam");
            let o_tipo_de_usuario = oModelM.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModelM.getProperty("/usuarioLoginID") : "";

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

                    let o_vector = [];
                    let o_llave = {};
                    data.forEach(reg => {
                        o_llave = {};
                        o_llave.ID_DOC = reg.ID_DOC;
                        o_llave.EM_RUC = reg.NIF_EM;
                        o_llave.ESTADO = reg.EST_DOC;
                        o_llave.FC_FEC_EMISION = this.fun_separar_fecha_hora(reg.FEC_EMISION)[0].Dato;
                        o_llave.FC_FEC_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[0].Dato;
                        o_llave.FC_HORA_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[1].Dato;
                        o_llave.FC_USER_REGISTRO = reg.NIF_EMP_USR;
                        o_llave.FEC_JOB = reg.ERP_FEC_BASE === null ? "" : reg.ERP_FEC_BASE;
                        o_llave.FEC_PAGO = reg.ERP_FEC_PAGO === null ? "" : reg.ERP_FEC_PAGO;
                        o_llave.FEC_VENCIMIENTO = reg.FEC_VENCIMIENTO;
                        o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                        o_llave.MONEDA = reg.MONEDA;
                        o_llave.NOM_COMERCIAL = reg.NAME_EMP_USR;
                        o_llave.NOM_DEM_RAZ = reg.REGNAME_EMP_USER;
                        o_llave.NOM_DEM_RAZ_ADQ = reg.REGNAME;
                        o_llave.RUC_ADQ = reg.NIF_EM;
                        o_llave.TASA_IGV = parseInt(reg.POR_TAX1).toString() + "%";
                        o_llave.TIPO_CARGA = reg.TIPO_DOC_ING;
                        o_llave.TIPO_DOC = reg.TIPO_DOC;
                        let o_total_desc = parseFloat(reg.TOTAL) - parseFloat(reg.TOTAL_TAX1);
                        o_llave.TOTAL_DESC = "";
                        o_llave.TOTAL_IGV = reg.TOTAL_TAX1;
                        o_llave.TOTAL_IMP = reg.TOTAL;
                        o_llave.UBL = reg.UBL;
                        o_llave.US_RUC = reg.NIF_EMP_USR; ERP_FEC_EST_P
                        o_llave.ERP_BANCO = reg.ERP_BANCO; //MM-AJUSTES-20250917
                        o_llave.ERP_CAMPO1 = reg.ERP_CAMPO1; //GM-AJUSTES-20252111
                        o_llave.ERP_FEC_EST_P = reg.ERP_FEC_EST_P; //MM-AJUSTES-20250917
                        o_llave.ERP_FEC_PDET = reg.ERP_FEC_PDET; //MM-AJUSTES-20250917
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    var oVectorCabeceraDetalle = o_vector;
                    var oModelJSON = new sap.ui.model.json.JSONModel(oVectorCabeceraDetalle);
                    var tamTabla = oModelJSON.getData().length;

                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla; i++) {
                        llave = {};
                        llave.ESTADO = oModelJSON.getData()[i].ESTADO;
                        llave.ESTADO2 = this.formatoEstado(oModelJSON.getData()[i].ESTADO);
                        llave.TIPO_CARGA = oModelJSON.getData()[i].TIPO_CARGA;
                        llave.TIPO_CARGA2 = this.formatoTipoCarga(oModelJSON.getData()[i].TIPO_CARGA);
                        this.formatoComprobante(oModelJSON.getData()[i].ID_FACTURA);
                        llave.REFERENCIA = oModelJSON.getData()[i].TIPO_DOC + "-" + this.formatoComprobante(oModelJSON.getData()[i].ID_FACTURA);
                        llave.FC_FEC_EMISION = oModelJSON.getData()[i].FC_FEC_EMISION;
                        llave.FC_FEC_REGISTRO = oModelJSON.getData()[i].FC_FEC_REGISTRO;
                        llave.FEC_JOB = oModelJSON.getData()[i].FEC_JOB;
                        llave.TOTAL_CON_IGV = parseFloat(oModelJSON.getData()[i].TOTAL_IMP, 10).toFixed(2);
                        llave.TOTAL_IGV = parseFloat(oModelJSON.getData()[i].TOTAL_IGV, 10).toFixed(2);
                        var varRestaImpIGV = parseFloat(oModelJSON.getData()[i].TOTAL_IMP, 10) - parseFloat(oModelJSON.getData()[i].TOTAL_IGV, 10);
                        llave.TOTAL_SIN_IGV = varRestaImpIGV.toFixed(2);
                        llave.MONEDA = oModelJSON.getData()[i].MONEDA;
                        llave.FEC_PAGO = oModelJSON.getData()[i].FEC_PAGO;
                        llave.FEC_VENCIMIENTO = oModelJSON.getData()[i].FEC_VENCIMIENTO;
                        llave.ERP_BANCO = oModelJSON.getData()[i].ERP_BANCO; //MM-AJUSTES-20250917
                         llave.ERP_CAMPO1 = oModelJSON.getData()[i].ERP_CAMPO1; //GM-AJUSTES-20252111
                        llave.ERP_FEC_EST_P = oModelJSON.getData()[i].ERP_FEC_EST_P; //MM-AJUSTES-20250917
                        llave.ERP_FEC_PDET = oModelJSON.getData()[i].ERP_FEC_PDET; //MM-AJUSTES-20250917
                        vector.push(llave);
                    }
                    oModel.setProperty("/listResFacReg", vector);
                    this.getView().byId("idTableResFacReg").setBusy(false);
                }.bind(this),
                error: function (oError) {
                    console.log(oError);
                    oModel.setProperty("/listResFacReg", []);
                    this.getView().byId("idTableResFacReg").setBusy(false);
                    this.getView().setBusy(false);

                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI.");
                }.bind(this)
            });
        },
        getDataResFacReg2: function () {//
            var canContinue = true;
            var inputs = [
                this.getView().byId("idFecEmision"),
                this.getView().byId("idFecPago")
            ];
            jQuery.each(inputs, function (i, input) {
                if (!input.getValue()) {
                    input.setValueState("Error");
                    canContinue = false;
                } else {
                    input.setValueState("None");
                }
            });
            if (canContinue) {
                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);
                this.getView().byId("idTableResFacReg").setBusy(true);

                //var url = "/odatabnv/odata2.svc/";
                var url = "" + this.varTableURL + "/";
                var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);

                var varUsuario = oModel.getProperty("/usuarioLogin");
                var varRUC = oModel.getProperty("/usuarioRuc");
                var allFilters = [];
                var sorters = [];
                var filter;
                var sorter;
                filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
                allFilters.push(filter);
                filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
                allFilters.push(filter);

                sorter = new sap.ui.model.Sorter("FEC_PAGO", true);
                sorters.push(sorter);

                /*oModelJson.read("/" + this.varTableT_FAC + "?$format=json", {
                    filters: allFilters,*/

                // PARAMETRO SOLO PARA ADMIN
                var oModelM = this.getView().getModel("myParam");
                let o_tipo_de_usuario = oModelM.getProperty("/listTipoDeUsuario");
                let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModelM.getProperty("/usuarioLoginID") : "";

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

                        let o_vector = [];
                        let o_llave = {};
                        data.forEach(reg => {
                            o_llave = {};
                            o_llave.ID_DOC = reg.ID_DOC;
                            o_llave.EM_RUC = reg.NIF_EM;
                            o_llave.ESTADO = reg.EST_DOC;
                            o_llave.FC_FEC_EMISION = this.fun_separar_fecha_hora(reg.FEC_EMISION)[0].Dato;
                            o_llave.FC_FEC_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[0].Dato;
                            o_llave.FC_HORA_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[1].Dato;
                            o_llave.FC_USER_REGISTRO = reg.NIF_EMP_USR;
                            o_llave.FEC_JOB = reg.ERP_FEC_BASE === null ? "" : reg.ERP_FEC_BASE;
                            o_llave.FEC_PAGO = reg.ERP_FEC_PAGO === null ? "" : reg.ERP_FEC_PAGO;
                            o_llave.FEC_VENCIMIENTO = reg.FEC_VENCIMIENTO;
                            o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                            o_llave.MONEDA = reg.MONEDA;
                            o_llave.NOM_COMERCIAL = reg.NAME_EMP_USR;
                            o_llave.NOM_DEM_RAZ = reg.REGNAME_EMP_USER;
                            o_llave.NOM_DEM_RAZ_ADQ = reg.REGNAME;
                            o_llave.RUC_ADQ = reg.NIF_EM;
                            o_llave.TASA_IGV = parseInt(reg.POR_TAX1).toString() + "%";
                            o_llave.TIPO_CARGA = reg.TIPO_DOC_ING;
                            o_llave.TIPO_DOC = reg.TIPO_DOC;
                            let o_total_desc = parseFloat(reg.TOTAL) - parseFloat(reg.TOTAL_TAX1);
                            o_llave.TOTAL_DESC = "";
                            o_llave.TOTAL_IGV = reg.TOTAL_TAX1;
                            o_llave.TOTAL_IMP = reg.TOTAL;
                            o_llave.UBL = reg.UBL;
                            o_llave.US_RUC = reg.NIF_EMP_USR;
                            o_llave.ERP_BANCO = reg.ERP_BANCO; //MM-AJUSTES-20250917
                            o_llave.ERP_CAMPO1 = reg.ERP_CAMPO1; //GM-AJUSTES-20252111
                            o_llave.ERP_FEC_EST_P = reg.ERP_FEC_EST_P; //MM-AJUSTES-20250917
                            o_llave.ERP_FEC_PDET = reg.ERP_FEC_PDET; //MM-AJUSTES-20250917
                            o_vector.push(o_llave);
                        });
                        console.log(o_vector);

                        var oVectorCabeceraDetalle = o_vector;
                        var oModelJSON = new sap.ui.model.json.JSONModel(oVectorCabeceraDetalle);
                        var tamTabla = oModelJSON.getData().length;

                        var vector = [];

                        var llave = {};
                        for (var i = 0; i < tamTabla; i++) {
                            llave = {};
                            llave.ESTADO = oModelJSON.getData()[i].ESTADO;
                            llave.ESTADO2 = this.formatoEstado(oModelJSON.getData()[i].ESTADO);
                            llave.TIPO_CARGA = oModelJSON.getData()[i].TIPO_CARGA;
                            llave.TIPO_CARGA2 = this.formatoTipoCarga(oModelJSON.getData()[i].TIPO_CARGA);
                            this.formatoComprobante(oModelJSON.getData()[i].ID_FACTURA);
                            llave.REFERENCIA = oModelJSON.getData()[i].TIPO_DOC + "-" + this.formatoComprobante(oModelJSON.getData()[i].ID_FACTURA);
                            llave.FC_FEC_EMISION = oModelJSON.getData()[i].FC_FEC_EMISION;
                            llave.FC_FEC_REGISTRO = oModelJSON.getData()[i].FC_FEC_REGISTRO;
                            llave.FEC_JOB = oModelJSON.getData()[i].FEC_JOB;
                            llave.TOTAL_CON_IGV = parseFloat(oModelJSON.getData()[i].TOTAL_IMP, 10).toFixed(2);
                            llave.TOTAL_IGV = parseFloat(oModelJSON.getData()[i].TOTAL_IGV, 10).toFixed(2);
                            var varRestaImpIGV = parseFloat(oModelJSON.getData()[i].TOTAL_IMP, 10) - parseFloat(oModelJSON.getData()[i].TOTAL_IGV, 10);
                            llave.TOTAL_SIN_IGV = varRestaImpIGV.toFixed(2);
                            llave.MONEDA = oModelJSON.getData()[i].MONEDA;
                            llave.FEC_PAGO = oModelJSON.getData()[i].FEC_PAGO;
                            llave.FEC_VENCIMIENTO = oModelJSON.getData()[i].FEC_VENCIMIENTO;
                            llave.ERP_BANCO = oModelJSON.getData()[i].ERP_BANCO; //MM-AJUSTES-20250917
                            llave.ERP_CAMPO1 = oModelJSON.getData()[i].ERP_CAMPO1; //GM-AJUSTES-20252111
                            llave.ERP_FEC_EST_P = oModelJSON.getData()[i].ERP_FEC_EST_P; //MM-AJUSTES-20250917
                            llave.ERP_FEC_PDET = oModelJSON.getData()[i].ERP_FEC_PDET; //MM-AJUSTES-20250917
                            var fecha2 = this.getView().byId("idFecEmision").getValue();
                            var fecha1 = this.getView().byId("idFecPago").getValue();
                            var fechaRegistro = oModelJSON.getData()[i].FC_FEC_REGISTRO;
                            fechaRegistro = fechaRegistro.split("/");
                            fechaRegistro = fechaRegistro[0] + "" + fechaRegistro[1] + "" + fechaRegistro[2];
                            fechaRegistro = parseInt(fechaRegistro.toString(), 10);
                            if (parseInt(fecha1, 10) >= fechaRegistro && parseInt(fecha2, 10) <= fechaRegistro) {
                                vector.push(llave);
                            }
                            vector.push(llave);
                        }
                        oModel.setProperty("/listResFacReg", vector);
                        this.getView().byId("idTableResFacReg").setBusy(false);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        oModel.setProperty("/listResFacReg", []);
                        this.getView().byId("idTableResFacReg").setBusy(false);
                        this.getView().setBusy(false);

                        MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI.");
                    }.bind(this)
                });

            } else {
                var dialog = new sap.m.Dialog({
                    title: "Alerta",
                    type: "Message",
                    state: "Warning",
                    content: new sap.m.Text({
                        text: "Se requiere ingresar todos los campos."

                    }),
                    beginButton: new sap.m.Button({
                        text: "Aceptar",
                        type: "Transparent",
                        press: function () {
                            dialog.close();
                            dialog.destroy();

                        }
                    }),
                    afterClose: function () {
                        dialog.destroy();
                    }
                });
                dialog.open();
            }
        },

        formatoValorFecha: function (fec) {

            if (fec !== "" && fec !== null && fec !== undefined && fec !== "0000-00-00") {
                return fec;
            } else {
                return "";
            }
        },

        formatoEstado: function (est) {

            if (est !== "" && est !== null && est !== undefined) {
                if (est === "P") {
                    return "Pre-registrado";
                } else if (est === "C") {
                    return "Contabilizado";
                } else if (est === "O") {
                    return "Observado";
                } else if (est === "R") {
                    return "Registrado";
                } else if (est === "E") {
                    return "Error de registro";
                } else if (est === "G") {
                    return "Pagado";
                }
            } else {
                return "Sin Asignar";
            }
        },

        formatEstadoFactura2: function (est) {

            if (est !== "" && est !== null && est !== undefined) {
                if (est === "P") {
                    return "Information";
                } else if (est === "R") {
                    return "Warning";
                } else if (est === "C") {
                    return "Warning";
                } else if (est === "G") {
                    return "Success";
                } else if (est === "O") {
                    return "Error";
                } else if (est === "N") {
                    //return "#8cff66";
                    return "Warning";
                } else {
                    return "Error";
                }
            } else {
                return "Error";
            }
        },

        formatEstadoFactura3: function (est) {

            if (est !== "" && est !== null && est !== undefined) {
                if (est === "P") {
                    return 1;
                } else if (est === "C") {
                    return 6;
                } else if (est === "O") {
                    return 3;
                } else if (est === "R") {
                    return 7;
                } else if (est === "E") {
                    return 3;
                } else if (est === "G") {
                    return 8;
                }
            } else {
                return 9;
            }
        },

        btnFiltrar: function () {

            var filter;
            var filters1 = [];
            var filters2 = [];
            var filters3 = [];
            var filters4 = [];
            var filtersT = [];

            var varTipoCarga = this.getView().byId("idTipoCarga").getSelectedKey().toString();
            /*var varNumFactura = this.getView().byId("idNumFactura").getValue().toString();
            var varFecEmision = this.getView().byId("idFecEmision").getValue().toString();
            var varFecPago = this.getView().byId("idFecPago").getValue().toString();*/


            if (varTipoCarga !== "" && varTipoCarga !== "T") {
                filter = new sap.ui.model.Filter("TIPO_CARGA", sap.ui.model.FilterOperator.EQ, varTipoCarga);
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
            } else {
                filter = new sap.ui.model.Filter("TIPO_CARGA", sap.ui.model.FilterOperator.Contains, "");
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
            }


            var list = this.getView().byId("idTableResFacReg");
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },

        formatoComprobante: function (val) {

            var varbinpallettxt = "";
            var vectorbinpallettxt = [];
            var llavebinpallettxt = {};
            for (var k = 0; k < val.length; k++) {
                if (val.substring(k, k + 1) !== "-") {
                    varbinpallettxt = varbinpallettxt + val.substring(k, k + 1);
                }
                if (val.substring(k, k + 1) === "-" || k === val.length - 1) {
                    llavebinpallettxt = {};
                    llavebinpallettxt.Dato = varbinpallettxt;
                    vectorbinpallettxt.push(llavebinpallettxt);
                    varbinpallettxt = "";
                }
            }

            var varComprobante = vectorbinpallettxt[1].Dato.toString();

            var varTamNumSerie = varComprobante.length;

            var varNenNumSerie = "";
            if (varTamNumSerie === 8) {
                varNenNumSerie = varComprobante;
            } else if (varTamNumSerie === 7) {
                varNenNumSerie = "0" + varComprobante;
            } else if (varTamNumSerie === 6) {
                varNenNumSerie = "00" + varComprobante;
            } else if (varTamNumSerie === 5) {
                varNenNumSerie = "000" + varComprobante;
            } else if (varTamNumSerie === 4) {
                varNenNumSerie = "0000" + varComprobante;
            } else if (varTamNumSerie === 3) {
                varNenNumSerie = "00000" + varComprobante;
            } else if (varTamNumSerie === 2) {
                varNenNumSerie = "000000" + varComprobante;
            } else if (varTamNumSerie === 1) {
                varNenNumSerie = "0000000" + varComprobante;
            }

            var varResultado = vectorbinpallettxt[0].Dato.toString() + "-" + varNenNumSerie.toString();

            return varResultado;
        },

        formatoTipoCarga: function (est) {

            if (est !== "" && est !== null && est !== undefined) {
                if (est === "N") {
                    return "Consignación";
                } else if (est === "C") {
                    return "Contratista";
                } else if (est === "V") {
                    return "Nota de Cred. sin pedido";
                } else if (est === "M") {
                    return "Material";
                } else if (est === "S") {
                    return "Servicios";
                } else if (est === "O") {
                    return "Miscelaneos";
                } else if (est === "D") {
                    return "Nota de Cred. con pedido";
                }
            } else {
                return "Sin Vale/HES";
            }
        },

        funFormatoFecha: function (fecha) {

            if (fecha !== "" && fecha !== null && fecha !== undefined) {
                var vartxt1 = "";
                var vectortxt1 = [];
                var llavetxt1 = {};
                for (var k = 0; k < fecha.length; k++) {
                    if (fecha.substring(k, k + 1) !== "/") {
                        vartxt1 = vartxt1 + fecha.substring(k, k + 1);
                    }
                    if (fecha.substring(k, k + 1) === "/" || k === fecha.length - 1) {
                        llavetxt1 = {};
                        llavetxt1.Dato = vartxt1;
                        vectortxt1.push(llavetxt1);
                        vartxt1 = "";
                    }
                }

                var varFechaModificada;
                if (vectortxt1.length !== 0) {
                    varFechaModificada = vectortxt1[0].Dato + "-" + vectortxt1[1].Dato + "-" + vectortxt1[2].Dato;
                } else {
                    varFechaModificada = fecha;
                }
                return varFechaModificada;
            }
        },

        onPressExcel: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            var varT_FAC_REGISTRADAS = oModel.getProperty("/listResFacReg");

            oModel.setProperty("/tblResFacRegExcel", varT_FAC_REGISTRADAS);

            this.onExport();
        },

        onExport: function () {
            var aCols, aProducts, oSettings, oSheet;

            aCols = this.createColumnConfig();
            aProducts = this.getView().getModel("myParam").getProperty('/tblResFacRegExcel');

            oSettings = {
                workbook: {
                    columns: aCols
                },
                dataSource: aProducts,
                fileName: "RepFacturasRegistradas.xlsx"
            };

            oSheet = new Spreadsheet(oSettings);
            oSheet.build()
                .then(function () {
                    this.getView().setBusy(false);
                    sap.m.MessageToast.show("Se realizó la exportación del reporte con éxito.");
                }.bind(this))
                .finally(function () {
                    this.getView().setBusy(false);
                    oSheet.destroy();
                }.bind(this));
        },

        createColumnConfig: function () {

            var aCols = [];

            aCols.push({
                label: 'Estado',
                property: 'ESTADO2',
                type: 'string'
            });
            aCols.push({
                label: 'Tipo de Carga',
                property: 'TIPO_CARGA2',
                type: 'string'
            });
            aCols.push({
                label: 'Número factura',
                property: 'REFERENCIA',
                type: 'string'
            });
            aCols.push({
                label: 'F. de emisión',
                property: 'FC_FEC_EMISION',
                type: 'string'
            });
            /* aCols.push({
                label: 'F. de registro',
                property: 'FC_FEC_REGISTRO',
                type: 'string'
            }); */
            /*aCols.push({
                label: 'F. prog. pago',
                property: 'FEC_VENCIMIENTO',
                type: 'string'
            });*/
            aCols.push({
                label: 'F. Est. Pago',
                property: 'ERP_FEC_EST_P',
                type: 'string'
            });
            aCols.push({
                label: 'F. de pago',
                property: 'FEC_PAGO',
                type: 'string'
            });
            aCols.push({
                label: 'Importe con IGV',
                property: 'TOTAL_CON_IGV',
                type: 'string'
            });
            aCols.push({
                label: 'Total IGV',
                property: 'TOTAL_IGV',
                type: 'string'
            });
            aCols.push({
                label: 'Importe sin IGV',
                property: 'TOTAL_SIN_IGV',
                type: 'string'
            });
            aCols.push({
                label: 'Moneda',
                property: 'MONEDA',
                type: 'string'
            });
            aCols.push({
                label: 'F. Pago Detr',
                property: 'ERP_FEC_PDET',
                type: 'string'
            });
            aCols.push({
                label: 'Banco',
                property: 'ERP_BANCO',
                type: 'string'
            });

            return aCols;
        },
        onPress_logout: function () { window.location.replace('./logout'); },
    });
});