sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/unified/FileUploader",
    "sap/m/MessageToast",
    "sap/m/UploadCollectionParameter"
], function (Controller, FileUploader, MessageToast, UploadCollectionParameter) {
    "use strict";

    return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Reporte_Vale", {

        contPos: 0,
        contOC: 0,
        contDoc: 0,
        totalDetalle: 0,
        totalPosicion: 0,
        realizarDialog: true,
        varCorreoUsuarioGlobal: "",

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
        varTableT_ORD: "",
        varTableT_ORD_DET: "",
        varTableT_ING: "",
        varTableT_ING_DET: "",
        varTableT_TIP_CAR: "",
        varTableT_USER: "",
        varTableT_USUARIO_EMP: "",
        varTableT_USUARIO_PRO: "",
        varTableT_USUARIO_LOGIN: "",
        varTableT_RESP_ORDEN: "",
        token: "",

        onInit: function () {

            this.getRouter().getRoute("Vista_Reporte_Vale").attachMatched(this._onRouteMatched, this);

            //this.getView().addStyleClass("sapUiSizeCompact");
            //this.getView().byId("idTableItemFacturasV").setSelectionMode("Single");
            //this.getView().byId("idTableItemFacturasV").setSelectionBehavior("RowOnly");
            //this.getView().byId("idTableItemFacturasH").setSelectionMode("Single");
            //this.getView().byId("idTableItemFacturasH").setSelectionBehavior("RowOnly");
            //this.getView().byId("idDescargarPDF").addStyleClass("miIconoBlanco");
            //this.getView().byId("idLogOff").addStyleClass("miIconoBlanco");
            //this.getView().byId("idNavMenu").addStyleClass("miIconoBlanco");
            //this.getView().byId("idFilter").addStyleClass("miIconoBlanco");
            this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
            this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");
        },

        pressDocumento: function (evt) {
            var objeto = evt.getSource().getBindingContext("myParam").getObject();
            var filename = objeto.NOMBRE_DOC;
            //var uri = "/DOCUMENT/694863de149e24d473633dd5/root/" + filename;
            //var uri = "" + this.varTableDocument + "/" + filename;
            var uri = "/dms/" + filename;
            var link = document.createElement("a");
            link.download = filename;
            link.href = uri;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        },
        handleTitlePress: function (evt) {
            var factura = this.getView().byId("ohFac").getBindingContext("myParam").getObject().ID_FACTURA;

            var filename = factura + ".xml";
            //var uri = "/DOCUMENT/694863de149e24d473633dd5/root/" + filename;
            var uri = "" + this.varTableDocument + "/" + filename;
            var link = document.createElement("a");
            link.download = filename;
            link.href = uri;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        },
        getRouter: function () {

            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        onSearchFac: function (oEvt) {

            var aFilters = [];
            var sQuery = oEvt.getSource().getValue();
            var valorBuscado = "";
            var oModel = this.getView().getModel("myParam");
            var tipoFiltro = oModel.getProperty("/tipoFiltro");
            if (tipoFiltro === "idMateriales") {
                valorBuscado = "DOC_ING";
            } else {
                valorBuscado = "HES_ING";
            }

            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter(valorBuscado, sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("DOC_ING", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
                filter = new sap.ui.model.Filter("HES_ING", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);

                // Actualiza la lista
                var list = this.byId("idListMaster1");
                var binding = list.getBinding("items");
                binding.filter(new sap.ui.model.Filter(aFilters, false), "Application");
            } else if (sQuery.length === 0) {
                var filter = new sap.ui.model.Filter(valorBuscado, sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);

                // Actualiza la lista
                var list = this.byId("idListMaster1");
                var binding = list.getBinding("items");
                binding.filter(aFilters, "Application");
            }

        },
        _onRouteMatched: function () {

            console.log("_onRouteMatched");
            var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
            oProductDetail1PanelCabecera.setVisible(false);
            this.getView().byId("idDescargarPDF").setVisible(false);
            var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
            oProductDetail1PanelIconBar.setVisible(false);
            var oModel = this.getView().getModel("myParam");
            var registroCheck = {};
            registroCheck.rTipo = true;
            registroCheck.rFecha = false;
            oModel.setProperty("/listCheck", registroCheck);
            oModel.setProperty("/tipoFiltro", "idMateriales");
            oModel.setProperty("/tipoFiltroDescripcion", "Doc. material disponible a facturar");
            oModel.setProperty("/listCheckAsignacion/rOpc", false);
            oModel.setProperty("/fechaDesde", new Date());
            oModel.setProperty("/fechaHasta", new Date());

            this.getView().byId("idListMaster1").removeSelections(true);
            this.getView().byId("idTableItemFacturasV").setVisible(true);
            this.getView().byId("idTableItemFacturasH").setVisible(false);


            this.getView().byId("idTextoSociedad").setText(oModel.getProperty("/textoSociedadVistas"));
            this.getView().byId("productInput").setText(oModel.getProperty("/textoProveedorVistas"));
            this.getView().byId("productInputEstan").setText(oModel.getProperty("/textoProveedorVistas"));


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
            this.varTableT_ORD = oModel.getProperty("/listTablasOData/clistTablasODataT_ORD");
            this.varTableT_ORD_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_ORD_DET");
            this.varTableT_ING = oModel.getProperty("/listTablasOData/clistTablasODataT_ING");
            this.varTableT_ING_DET = oModel.getProperty("/listTablasOData/clistTablasODataT_ING_DET");
            this.varTableT_TIP_CAR = oModel.getProperty("/listTablasOData/clistTablasODataT_TIP_CAR");
            this.varTableT_USER = oModel.getProperty("/listTablasOData/clistTablasODataT_USER");
            this.varTableT_USUARIO_EMP = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_EMP");
            this.varTableT_USUARIO_PRO = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_PRO");
            this.varTableT_USUARIO_LOGIN = oModel.getProperty("/listTablasOData/clistTablasODataT_USUARIO_LOGIN");
            this.varTableT_RESP_ORDEN = oModel.getProperty("/listTablasOData/clistTablasODataT_RESP_ORDEN");
            this.varTableT_SERVICIOS = oModel.getProperty("/listTablasOData/clistTablasODataT_SERVICIOS");

            console.log(oModel.getProperty("/usuarioLogin"));

            oModel.setProperty("/varResponOrdenCompra", "");
            oModel.setProperty("/listReporteVale", []); //20250916


            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);

            this.btnSeleccionarFiltros();
        },

        onAfterRendering: function () {
            var oModel = this.getView().getModel("myParam");
            this.token = oModel.getProperty("/token");
            console.log("this.token");
            console.log(this.token);
        },

        documentoValor: function (valor) {

            if (valor !== "" && valor !== null && valor !== undefined) {
                return valor;
            } else {
                return "---";
            }
        },
        fechaValor: function (fecha) {

            if (fecha !== "" && fecha !== null && fecha !== undefined) {
                return fecha;
            } else {
                return "--/--/----";
            }
        },
        horaValor: function (hora) {
            if (hora !== "" && hora !== null && hora !== undefined) {
                return hora;
            } else {
                return "--:--:--";
            }
        },
        documentoAsignado: function (doc) {

            if (doc !== "" && doc !== null && doc !== undefined) {
                return doc;
            } else {
                return "--Sin adjuntar--";
            }
        },
        tipoFormato: function (tipo) {

            if (tipo !== "" && tipo !== null && tipo !== undefined) {
                if (tipo === "Obligatorio") {
                    return "Error";
                } else {
                    return "Warning";
                }
            } else {
                return "None";
            }
        },
        estadoFormato: function (estado) {

            if (estado !== "" && estado !== null && estado !== undefined) {
                if (estado === "No Cargado") {
                    return "Error";
                } else {
                    return "Success";
                }
            } else {
                return "None";
            }
        },
        documentoFormato: function (formato) {

            if (formato !== "" && formato !== null && formato !== undefined) {
                if (formato.includes("doc")) {
                    return "sap-icon://doc-attachment";
                } else if (formato.includes("png") || formato.includes("ppm") || formato.includes("pgm") || formato.includes("pbm") || formato.includes(
                    "pnm") || formato.includes("jp")) {
                    return "sap-icon://picture";
                } else if (formato.includes("pdf")) {
                    return "sap-icon://pdf-attachment";
                } else if (formato.includes("xls") || formato.includes("csv")) {
                    return "sap-icon://excel-attachment";
                } else if (formato.includes("xml")) {
                    return "sap-icon://document-text";
                } else {
                    return "sap-icon://document";
                }
            } else {
                return "sap-icon://document";
            }
        },
        convertirDecimal: function (valor) {

            var oNumberFormat = sap.ui.core.format.NumberFormat.getFloatInstance({
                maxFractionDigits: 2,
                groupingEnabled: true,
                groupingSeparator: ".",
                decimalSeparator: ","
            });

            return oNumberFormat.format(valor);
        },
        formatoCalculoDisponible: function (valor1, valor2, valor3) {
            if (valor1 === "" || valor1 === null || valor1 === undefined) {
                valor1 = "0";
            }
            if (valor2 === "" || valor2 === null || valor2 === undefined) {
                valor2 = "0";
            }
            if (valor3 === "" || valor3 === null || valor3 === undefined) {
                valor3 = "0";
            }
            valor1 = parseInt(valor1);
            valor2 = parseInt(valor2);
            valor3 = parseInt(valor3.toString());
            var calculo = valor1 - valor2 - valor3;
            return calculo.toString();
        },
        formatAvailableToObjectText: function (bAvailable) {

            if (bAvailable === "PENDIENTE") {
                return "PENDIENTE";
            } else if (bAvailable === "ACEPTADO") {
                return "FACTURADO";
            } else if (bAvailable === "ENTREGADO") {
                return "ENTREGADO";
            } else if (bAvailable === "FACTURADO") {
                return "FINALIZADO";
            } else {
                return bAvailable;
            }

        },
        formatAvailableToObjectState: function (bAvailable) {

            if (bAvailable === "PENDIENTE") {
                return "Error";
            } else if (bAvailable === "ACEPTADO") {
                return "Success";
            } else if (bAvailable === "ENTREGADO") {
                return "Warning";
            } else if (bAvailable === "FACTURADO") {
                return "Information";
            } else if (bAvailable === "Facturado") {
                return "Information";
            } else if (bAvailable === "Pendiente") {
                return "Error";
            } else if (bAvailable === "Entregado") {
                return "Warning";
            } else {
                return "None";
            }

        },
        btnRegresarMenu: function () {
            //	this.getView().byId("idTableItemFacturas").removeSelections(true);
            this.getRouter().navTo("Vista_Menu_Principal");
            this.getView().byId("idDescargarPDF").setVisible(false);
            this.getView().byId("idListMaster1").removeSelections(true);
        },
        clicItemFactura: function (oEvent) {
            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");
            var itemSeleccionado = oEvent.getSource().getSelectedItem();
            var factura = itemSeleccionado.getBindingContext("myParam").getObject();
            oModel.setProperty("/listConsultaResumenFacturaCabecera", factura);
            var varlistReporteValeDetalle = oModel.getProperty("/listReporteValeDetalle");
            varlistReporteValeDetalle = varlistReporteValeDetalle.filter(item => item.DE_NUMERO_ORDEN === factura.NUMERO_ORDEN);

            // Detalle
            var varCont = 0;
            var vector = [];
            var llave = {};
            var varSumaTotal = 0;
            var varSumaCantidad = 0;
            var varMoneda = "";
            var precioTotal = 0;
            for (var i = 0; i < varlistReporteValeDetalle.length; i++) {
                if (varlistReporteValeDetalle[i].US_RUC === factura.US_RUC &&
                    varlistReporteValeDetalle[i].EM_RUC === factura.EM_RUC &&
                    varlistReporteValeDetalle[i].DE_HOJA_ENTRADA === factura.HOJA_ENTRADA &&
                    varlistReporteValeDetalle[i].HES_ING === factura.HES_ING && //MM-AJUSTES-20250929
                    varlistReporteValeDetalle[i].DE_DOC_MATERIAL === factura.DOC_MATERIAL) {
                    precioTotal = varlistReporteValeDetalle[i].DE_TOTAL;
                    precioTotal = precioTotal.replace(/,/g, '');
                    varSumaTotal = parseFloat(varSumaTotal, 10) + parseFloat(precioTotal, 10);
                    varSumaCantidad = parseFloat(varSumaCantidad, 10) + parseFloat(varlistReporteValeDetalle[i].DE_CANTIDAD, 10);
                    varMoneda = varlistReporteValeDetalle[i].DE_MONEDA;

                    llave = {};
                    llave = varlistReporteValeDetalle[i];
                    vector.push(llave);

                    varCont++;
                }
            }
            var sumaTotal = varSumaTotal.toFixed(2);
            sumaTotal = this.numberWithCommas(sumaTotal);
            this.getView().byId("idlistConsultaResumenFacturaCabeceraCantidad").setText(varSumaCantidad);
            this.getView().byId("ohFac").setNumber(sumaTotal);
            this.getView().byId("ohFac").setNumberUnit(varMoneda);

            oModel.setProperty("/listConsultaResumenFacturaDetalle", vector);

            this.getView().byId("idlistConsultaResumenFacturaCabeceraPosiciones").setText(varCont);

            var varMensajeFlacEstado = "";
            var varStateFlacEstado = "";
            if (factura.FLAC === "") {
                varMensajeFlacEstado = "Disponible para facturar";
                varStateFlacEstado = "Success";
            } else {
                varMensajeFlacEstado = "Asignado a factura";
                varStateFlacEstado = "Information";
            }
            this.getView().byId("idlistConsultaResumenFacturaCabeceraEstado").setText(varMensajeFlacEstado);
            this.getView().byId("idlistConsultaResumenFacturaCabeceraEstado").setState(varStateFlacEstado);

            //this.getView().byId("idDescargarPDF").setVisible(true);
            this.getView().byId("idDescargarPDF").setVisible(false);
            this.getView().byId("ohFac").setVisible(true);
            this.getView().byId("idTabBarFac").setVisible(true);
            //this.getDataOrdenCompra();

        },
        numberWithCommas: function (x) {
            var parts = x.toString().split(".");
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            return parts.join(".");
        },
        formatoValeHoja: function (docMaterial, hojaServicio, guia, centro, tipo) {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");
            var varDetalleCabecera = oModel.getProperty("/listConsultaResumenFacturaCabecera");
            var varLista = oModel.getProperty("/listReporteVale");
            if (tipo === "M") {
                this.getView().byId("idTitleGuiaCentro").setTitle("Guía Remisión");
                this.getView().byId("idTitleGuiaCentro").setText(guia);
                this.getView().byId("ohFac").setIntro("Guía Remisión : " + guia);
                return "Orden de ingreso: " + docMaterial;
            } else {
                this.getView().byId("idTitleGuiaCentro").setTitle("Centro");
                this.getView().byId("idTitleGuiaCentro").setText(centro);
                this.getView().byId("ohFac").setIntro("Centro : " + centro);
                return "HES: " + hojaServicio; //MM-AJUSTES-20250917
            }
        },

        formatoValeHoja3: function (valor) {

            return parseInt(valor, 10);
        },
        formatoValeHoja4: function (tipo) {

            if (tipo === "S") {
                return "Servicio";
            } else if (tipo === "M") {
                return "Material";
            }
        },

        btnSeleccionarFiltros: function () {
            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var buttonTipo = new sap.m.SegmentedButton({
                selectedKey: oModel.getProperty("/tipoFiltro"),
                selectionChange: function (oEvent) {
                    var varOpcionTextoAsigancion = oEvent.getParameter("item").getText();
                    if (varOpcionTextoAsigancion === "Servicios") {
                        sap.ui.getCore().byId("idTextoAsignacion").setText("Doc. de servicio disponible a facturar");
                    } else if (varOpcionTextoAsigancion === "Materiales") {
                        sap.ui.getCore().byId("idTextoAsignacion").setText("Doc. de material disponible a facturar");
                    }
                },
                width: "100%"
            });
            var item = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://sales-quote",
                text: "Materiales",
                key: "idMateriales"
            });
            buttonTipo.addItem(item);
            item = new sap.m.SegmentedButtonItem({
                icon: "sap-icon://ppt-attachment",
                text: "Servicios",
                key: "idServicios"
            });
            buttonTipo.addItem(item);
            var oDialog = new sap.m.Dialog({
                icon: 'sap-icon://filter',
                title: "Asigne filtros",
                resizable: true,
                draggable: true,
                contentWidth: "350px",
                type: "Message",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox("idCheckTipo", {
                                selected: oModel.getProperty("/listCheck").rTipo,
                                editable: false,
                                select: function (evt) {
                                    var seleccionado = evt.getSource().getSelected();
                                    if (seleccionado) {
                                        buttonTipo.setEnabled(true);
                                    } else {
                                        buttonTipo.setEnabled(false);
                                    }
                                }
                            }), new sap.m.Label({
                                text: "Filtro por tipo de documento",
                                width: "100%"
                            })
                        ]
                    }),
                    buttonTipo,
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox("idCheckFecha", {
                                selected: oModel.getProperty("/listCheck").rFecha,
                                select: function (evt) {
                                    var seleccionado = evt.getSource().getSelected();
                                    if (seleccionado) {
                                        sap.ui.getCore().byId("idFecDesde").setEnabled(true);
                                        sap.ui.getCore().byId("idFecHasta").setEnabled(true);
                                    } else {
                                        sap.ui.getCore().byId("idFecHasta").setEnabled(false);
                                        sap.ui.getCore().byId("idFecDesde").setEnabled(false);
                                    }
                                }
                            }), new sap.m.Label({
                                text: "Filtro por entre fechas",
                                width: "100%"
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Fecha desde: ",
                            width: "40%",
                            textAlign: "Left",
                            design: "Bold"
                        }), new sap.m.DatePicker("idFecDesde", {
                            valueStateText: "El campo fecha desde no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaDesde"),
                            width: "60%"
                        })]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Fecha hasta: ",
                            width: "40%",
                            textAlign: "Left",
                            design: "Bold"
                        }), new sap.m.DatePicker("idFecHasta", {
                            valueStateText: "El campo fecha hasta no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaHasta"),
                            width: "60%"
                        })]
                    }),
                    new sap.m.Label({
                        text: "",
                        width: "100%"
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox("idCheckAsignacion", {
                                selected: oModel.getProperty("/listCheckAsignacion").rOpc,
                                select: function (evt) {
                                    var seleccionado = evt.getSource().getSelected();

                                    var registroCheckAsig = {};
                                    registroCheckAsig.rOpc = seleccionado;
                                    oModel.setProperty("/listCheckAsignacion", registroCheckAsig);
                                }
                            }),
                            new sap.m.Label("idTextoAsignacion", {
                                text: oModel.getProperty("/tipoFiltroDescripcion"),
                                wrapping: true,
                                width: "100%"
                            })
                        ]
                    })
                ],
                afterClose: function () {
                    oDialog.destroy();
                },
                afterOpen: function () {
                    var selectTipo = oModel.getProperty("/listCheck").rTipo;
                    if (selectTipo) {
                        buttonTipo.setEnabled(true);
                    } else {
                        buttonTipo.setEnabled(false);
                    }
                    var selectFecha = oModel.getProperty("/listCheck").rFecha;
                    if (selectFecha) {
                        sap.ui.getCore().byId("idFecDesde").setEnabled(true);
                        sap.ui.getCore().byId("idFecHasta").setEnabled(true);
                    } else {
                        sap.ui.getCore().byId("idFecHasta").setEnabled(false);
                        sap.ui.getCore().byId("idFecDesde").setEnabled(false);
                    }
                },
                beginButton: new sap.m.Button({
                    text: 'Filtrar',
                    icon: 'sap-icon://add-filter',
                    press: function () {
                        var chkTipo = sap.ui.getCore().byId("idCheckTipo").getSelected();
                        var chkFecha = sap.ui.getCore().byId("idCheckFecha").getSelected();
                        var varChkAsigancion = sap.ui.getCore().byId("idCheckAsignacion").getSelected();
                        var validarFecha = true;
                        if (chkFecha) {
                            var inputs = [sap.ui.getCore().byId("idFecDesde"),
                            sap.ui.getCore().byId("idFecHasta")
                            ];
                            jQuery.each(inputs, function (i, input) {
                                if (!input.getValue()) {
                                    input.setValueState("Error");
                                    validarFecha = false;
                                } else {
                                    input.setValueState("None");
                                }
                            });
                        }

                        var tipoButtonDescripcion = buttonTipo.getSelectedKey();
                        if (tipoButtonDescripcion === "idMateriales") {
                            oModel.setProperty("/tipoFiltroDescripcion", "Doc. de material disponible a facturar");
                        } else if (tipoButtonDescripcion === "idServicios") {
                            oModel.setProperty("/tipoFiltroDescripcion", "Doc. de servicio disponible a facturar");
                        }

                        if (validarFecha) {
                            var tipoButton = buttonTipo.getSelectedKey();
                            oModel.setProperty("/tipoFiltro", tipoButton);

                            var registroCheck = {};
                            registroCheck.rTipo = chkTipo;
                            registroCheck.rFecha = chkFecha;
                            oModel.setProperty("/listCheck", registroCheck);
                            var param01 = "";
                            if (tipoButton === "idMateriales") {
                                param01 = "M";
                                this.getView().byId("idTituloSumBin").setText("Reporte de Materiales");
                            } else {
                                param01 = "S";
                                this.getView().byId("idTituloSumBin").setText("Reporte de Servicios");
                            }

                            if (chkFecha) {
                                var fechaDesde = sap.ui.getCore().byId("idFecDesde").getDateValue();
                                var fechaHasta = sap.ui.getCore().byId("idFecHasta").getDateValue();
                                oModel.setProperty("/fechaDesde", fechaDesde);
                                oModel.setProperty("/fechaHasta", fechaHasta);
                                var fechaDesdeV = sap.ui.getCore().byId("idFecDesde").getValue();
                                var idFecHastaV = sap.ui.getCore().byId("idFecHasta").getValue();
                                //this.inicioListaFacturas(param01, fechaDesdeV, idFecHastaV);
                                this.inicioListaFacturas2(param01, fechaDesdeV, idFecHastaV, varChkAsigancion);
                            } else {
                                //this.inicioListaFacturas(param01, "", "");
                                this.inicioListaFacturas2(param01, "", "", varChkAsigancion);
                            }
                            oDialog.close();
                        } else {
                            sap.m.MessageToast.show("Se requiere ingresar todas las fechas.");
                        }
                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: 'sap-icon://sys-cancel',
                    press: function () {
                        oDialog.close();
                    }.bind(this)
                }),
            });
            oDialog.addStyleClass("sapUiSizeCompact");
            oDialog.open();
        },

        fun_obtener_ruc_empresa: function (s_centro) { //MM-AJUSTES-20250603

            var oModel = this.getView().getModel("myParam");
            let o_odata = oModel.getProperty("/listaEmpresasRUC");

            let o_respuesta = "";
            o_odata.forEach(reg => {
                if (reg.sociedad === s_centro) {
                    o_respuesta = reg.codigo;
                }
            });

            return o_respuesta;
        },

        fun_obtener_ruc_empresa: function (s_centro) { //MM-AJUSTES-20250603

            var oModel = this.getView().getModel("myParam");
            let o_odata = oModel.getProperty("/listaEmpresasRUC");

            let o_respuesta = "";
            o_odata.forEach(reg => {
                if (reg.sociedad === s_centro) {
                    o_respuesta = reg.codigo;
                }
            });

            return o_respuesta;
        },

        fun_agrupar_data: function (data) {

            const grouped = data.reduce((acc, item) => {
                const key = `${item.AZO}-${item.US_RUC}-${item.NUMERO_ORDEN}-${item.BUKRS}-${item.HES_ING}`; //AJUSTES-20250929
                if (!acc[key]) {
                    acc[key] = { ...item, registros: [] };
                }
                acc[key].registros.push(item);
                return acc;
            }, {});

            return Object.values(grouped);
        },

        inicioListaFacturas2: function (tipo, fecha1, fecha2, asignacion) {

            this.getView().byId("master1").setBusy(true);
            var oModelMyParam = this.getView().getModel("myParam");
            //var url = "/public/proveedores/tablap.xsodata";
            var url = "" + this.varTableURL + "";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oThis = this;
            var oModel2 = oThis.getView().getModel("myParam");
            var usuarioRuc = oModel2.getProperty("/usuarioRuc");
            var usuarioLogin = oModel2.getProperty("/usuarioLogin");

            var varTipo11 = "";
            var varTipo12 = "";
            if (tipo === "M") {
                varTipo11 = "M";
            } else if (tipo === "S") {
                varTipo11 = "S";
            }

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModelMyParam.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModelMyParam.getProperty("/usuarioLoginID") : "";

            $.ajax({ //MM-AJUSTES-20250603
                type: "GET",
                cache: false,
                url: "/cpdb2/getIng.php?SOC=" + oModelMyParam.getProperty("/usuarioSociedad") + "&EST=" + o_param_tipo_de_usuario,
                success: function (response) {
                    let data = JSON.parse(response).T_ING_DET;
                    let dataAdj = JSON.parse(response).T_ADJ; //20250916
                    data = data.filter(item => item.TIPO_DOC_ING === varTipo11);
                    if (asignacion) {
                        data = data.filter(item => item.EST_ING === "");
                    }
                    console.log(data);

                    /* Cabecera */

                    let o_vector_1 = [];
                    let o_llave_1 = {};
                    data.forEach(reg => {
                        o_llave_1 = {};
                        o_llave_1.AZO = reg.DOC_ING_ANO;
                        o_llave_1.BUKRS = reg.SOCIEDAD;
                        o_llave_1.CENTROS = "";
                        o_llave_1.COMPRADORS = "";
                        o_llave_1.DIRECCION = "";
                        o_llave_1.DOC_MATERIAL = ""; //MM-AJUSTES-20250917
                        o_llave_1.DOC_PROVEEDOR = "";
                        o_llave_1.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD);
                        o_llave_1.FEC_RECEPCION = reg.FEC_ING;
                        o_llave_1.FEC_RECEPCIONNEW = reg.FEC_ING;
                        o_llave_1.FLAC = reg.EST_ING;
                        o_llave_1.GUIA_REMISION = reg.REF_ING; //MM-AJUSTES-20250919
                        o_llave_1.HOJA_ENTRADA = ""; //MM-AJUSTES-20250917
                        o_llave_1.LIFNR = "";
                        o_llave_1.NROSOLICITU = "";
                        o_llave_1.NRO_CONTRATO = "";
                        o_llave_1.NUMERO_ORDEN = reg.OC_ING;
                        o_llave_1.POSICION_ORDEN = "";
                        o_llave_1.SOLICITUDS = "";
                        o_llave_1.TIPO = reg.TIPO_DOC_ING;
                        o_llave_1.USUARIO = "";
                        o_llave_1.US_RUC = reg.NIF_EMP_USR;
                        o_llave_1.DOC_ING = reg.DOC_ING;
                        o_llave_1.HES_ING = reg.HES_ING; //MM-AJUSTES-20250917

                        var fechaRegistro = reg.FEC_ING;
                        if (fecha1 !== "") {
                            fechaRegistro = fechaRegistro.split("-");
                            fechaRegistro = fechaRegistro[0] + "" + fechaRegistro[1] + "" + fechaRegistro[2];
                            fechaRegistro = parseInt(fechaRegistro.toString(), 10);
                            if (parseInt(fecha2, 10) >= fechaRegistro && parseInt(fecha1, 10) <= fechaRegistro) {
                                o_vector_1.push(o_llave_1);
                            }
                        } else {
                            o_vector_1.push(o_llave_1);
                        }
                    });

                    console.log(o_vector_1);
                    let o_cabecera = this.fun_agrupar_data(o_vector_1);
                    console.log(o_cabecera);

                    oModelMyParam.setProperty("/listReporteVale", o_cabecera);
                    oModelMyParam.setProperty("/listReporteValeAdjuntos", dataAdj); //20250916

                    if (tipo === "M") {
                        this.getView().byId("idTituloOrden").setText("Lista de Materiales (" + o_cabecera.length + ")");
                        this.getView().byId("idListMaster1").removeSelections(true);
                        this.getView().byId("idTableItemFacturasV").setVisible(true);
                        this.getView().byId("idTableItemFacturasH").setVisible(false);
                    } else {
                        this.getView().byId("idTituloOrden").setText("Lista de Servicios (" + o_cabecera.length + ")");
                        this.getView().byId("idListMaster1").removeSelections(true);
                        this.getView().byId("idTableItemFacturasV").setVisible(false);
                        this.getView().byId("idTableItemFacturasH").setVisible(true);
                    }
                    var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
                    oProductDetail1PanelCabecera.setVisible(false);
                    this.getView().byId("idDescargarPDF").setVisible(false);
                    var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
                    oProductDetail1PanelIconBar.setVisible(false);
                    this.getView().byId("master1").setBusy(false);

                    /* Detalle */

                    let o_vector_2 = [];
                    let o_llave_2 = {};
                    data.forEach(reg => {
                        o_llave_2 = {};
                        o_llave_2.ALMACEN = reg.ALM_MAT;
                        o_llave_2.CENTROS = "";
                        o_llave_2.CENTROV = "";
                        o_llave_2.COMPRADORS = "";
                        o_llave_2.COMPRADORV = "";
                        o_llave_2.DE_ANO = reg.DOC_ING_ANO;
                        o_llave_2.DE_CANTIDAD = reg.CANT_ITEM;
                        o_llave_2.DE_CANTIDAD_A_FACTURAR = reg.CANT_ITEM_PEND;
                        o_llave_2.DE_COD_EMPRESA = "";
                        o_llave_2.DE_CONDICION = "";
                        o_llave_2.DE_DESCRIPCION = reg.DESC_ITEM;
                        o_llave_2.DE_DIRECCION = "";
                        o_llave_2.DE_DOC_MATERIAL = "";
                        o_llave_2.DE_ESTADO = "";
                        o_llave_2.DE_FACTURA = "";
                        o_llave_2.DE_FEC_ACEPTACION = "";
                        o_llave_2.DE_FEC_CONTABILIZACION = "";
                        o_llave_2.DE_FEC_REGISTRO = reg.DOC_ING;
                        o_llave_2.DE_FLAC = reg.EST_ING;
                        o_llave_2.DE_GUIA_REMISION = "";
                        o_llave_2.DE_HOJA_ENTRADA = "";
                        o_llave_2.DE_IGV = "";
                        o_llave_2.DE_LIBERADO = "";
                        o_llave_2.DE_MONEDA = reg.MON_ITEM;
                        o_llave_2.DE_NUMERO_ORDEN = reg.OC_ING;
                        o_llave_2.DE_NUM_ACEPTACION = "";
                        o_llave_2.DE_NUM_ARTICULO = "";
                        o_llave_2.DE_NUM_DOC_SAP = "";
                        o_llave_2.DE_NUM_FACTURA = "";
                        o_llave_2.DE_NUM_MATERIAL = "";
                        o_llave_2.DE_NUM_SERVICIO = "";
                        o_llave_2.DE_PEDIDO = "";
                        o_llave_2.DE_POSICION = reg.OC_ING_POS;
                        o_llave_2.DE_POS_DOC_MATERIAL = reg.POS_ING;
                        o_llave_2.DE_PRECIO = "";
                        o_llave_2.DE_SITUACION1 = "";
                        o_llave_2.DE_SITUACION2 = "";
                        o_llave_2.DE_SUBTOTAL = "";
                        o_llave_2.DE_TIPO = reg.TIPO_DOC_ING;
                        o_llave_2.DE_TOTAL = reg.IMP_ITEM;
                        o_llave_2.DE_UND_MEDIDA = reg.UN_ITEM;
                        o_llave_2.DOC_PROVEEDOR = "";
                        o_llave_2.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD);
                        o_llave_2.LOTE = reg.LOTE_MAT;
                        o_llave_2.NON_CENTRO = "";
                        o_llave_2.NOTA_RECEPCION = "";
                        o_llave_2.NROSOLICITU = "";
                        o_llave_2.NRO_CONTRATO = "";
                        o_llave_2.RECEPTOR = "";
                        o_llave_2.REFERENCIA = "";
                        o_llave_2.SOLICITUDS = "";
                        o_llave_2.UBICACION = "";
                        o_llave_2.USUARIO = "";
                        o_llave_2.US_RUC = reg.NIF_EMP_USR;
                        o_llave_2.COD_ITEM = reg.COD_ITEM;
                        o_llave_2.DESC_UN_ITEM = reg.DESC_UN_ITEM;
                        o_llave_2.POS_REQ_OC = reg.POS_REQ_OC;
                        o_llave_2.REF_ING = reg.REF_ING;
                        o_llave_2.REQ_OC = reg.REQ_OC;
                        o_llave_2.UN_ITEM_PEND = reg.UN_ITEM_PEND;
                        o_llave_2.HES_ING = reg.HES_ING; //MM-AJUSTES-20250929
                        o_llave_2.selectItem = false;
                        o_vector_2.push(o_llave_2);
                    });
                    console.log(o_vector_2);
                    oModelMyParam.setProperty("/listReporteValeDetalle", o_vector_2);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                    oModel2.setProperty("/listReporteVale", []);
                    this.getView().byId("idTituloOrden").setText("Lista de Vales (0)");
                    this.getView().byId("master1").setBusy(false);
                }.bind(this)
            });

            /* var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                $.ajax({
                    type: "GET",
                    async: false,
                    url: this.varTableURL + "/" + this.varTableT_ING + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=(TIPO eq '" + varTipo11 + "' or TIPO eq '" + varTipo12 + "') and EM_RUC eq '" + usuarioRuc + "' and US_RUC eq '" + usuarioLogin + "' and (AZO eq '" + oModel9.getProperty("/oGlobalTipoFechaAnio01") + "' or AZO eq '2023')",
                    success: function (response) {

                        var oDataHana = response.value;

                        console.log(oDataHana.length);
                        if (oDataHana.length !== 0) {

                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oVector = {};
                            if (oDataHana.length !== 0) {
                                for (var i = 0; i < oDataHana.length; i++) {
                                    oVector = {};
                                    oVector = oDataHana[i];
                                    oMatriz.push(oVector);
                                }
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                            } else {
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            }
                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

                            var oParametro10 = parseInt(this.oGlobalIteracion0, 10);
                            oParametro10 = oParametro10 + 1000;
                            this.oGlobalIteracion0 = oParametro10.toString();
                            console.log(this.oGlobalIteracion0);
                            this.oGlobalStop10 = "S";
                        } else {
                            this.oGlobalStop10 = "N";
                            this.oEntrar = "S";
                        }

                        if (this.oEntrar === "S") {
                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oModelJSON = new sap.ui.model.json.JSONModel(oVectorCabeceraDetalle);
                            var lenghtV = oModelJSON.getData().length;

                            $.ajax({
                                type: "GET",
                                url: this.varTableURL + "/" + this.varTableT_OC_DET + "?$format=json&$filter=(DE_TIPO eq '" + varTipo11 + "' or DE_TIPO eq '" + varTipo12 + "') and EM_RUC eq '" + usuarioRuc + "' and US_RUC eq '" + usuarioLogin + "'",
                                success: function (response) {

                                    var oModelJSONOC = new sap.ui.model.json.JSONModel(response.value);
                                    var lenghtVOC = oModelJSONOC.getData().length;

                                    var vectorOC = [];
                                    var llaveOC = {};

                                    for (var i = 0; i < lenghtVOC; i++) {
                                        llaveOC = {};
                                        llaveOC = oModelJSONOC.getData()[i];
                                        vectorOC.push(llaveOC);
                                    }

                                    var vector = [];
                                    var llave = {};

                                    for (var i = 0; i < lenghtV; i++) {
                                        llave = {};
                                        llave.AZO = oModelJSON.getData()[i].AZO;
                                        llave.BUKRS = oModelJSON.getData()[i].BUKRS;
                                        llave.CENTROS = oModelJSON.getData()[i].CENTROS;
                                        llave.COMPRADORS = oModelJSON.getData()[i].COMPRADORS;
                                        llave.DIRECCION = oModelJSON.getData()[i].DIRECCION;
                                        llave.DOC_MATERIAL = oModelJSON.getData()[i].DOC_MATERIAL;
                                        llave.DOC_PROVEEDOR = oModelJSON.getData()[i].DOC_PROVEEDOR;
                                        llave.EM_RUC = oModelJSON.getData()[i].EM_RUC;
                                        llave.FEC_RECEPCION = oModelJSON.getData()[i].FEC_RECEPCION;
                                        llave.FEC_RECEPCIONNEW = this.formatoFecha(oModelJSON.getData()[i].FEC_RECEPCION);
                                        var fechaRegistro = oModelJSON.getData()[i].FEC_RECEPCION;
                                        llave.GUIA_REMISION = oModelJSON.getData()[i].GUIA_REMISION;
                                        llave.HOJA_ENTRADA = oModelJSON.getData()[i].HOJA_ENTRADA;
                                        llave.LIFNR = oModelJSON.getData()[i].LIFNR;
                                        llave.NRO_CONTRATO = oModelJSON.getData()[i].NRO_CONTRATO;
                                        llave.NROSOLICITU = oModelJSON.getData()[i].NROSOLICITU;
                                        llave.NUMERO_ORDEN = oModelJSON.getData()[i].NUMERO_ORDEN;
                                        llave.POSICION_ORDEN = oModelJSON.getData()[i].POSICION_ORDEN;
                                        llave.SOLICITUDS = oModelJSON.getData()[i].SOLICITUDS;
                                        llave.TIPO = oModelJSON.getData()[i].TIPO;
                                        llave.US_RUC = oModelJSON.getData()[i].US_RUC;
                                        llave.USUARIO = oModelJSON.getData()[i].USUARIO;
                                        llave.FLAC = "";
                                        for (var j = 0; j < vectorOC.length; j++) {
                                            if (oModelJSON.getData()[i].HOJA_ENTRADA === vectorOC[j].DE_HOJA_ENTRADA &&
                                                oModelJSON.getData()[i].EM_RUC === vectorOC[j].EM_RUC &&
                                                oModelJSON.getData()[i].DOC_MATERIAL === vectorOC[j].DE_DOC_MATERIAL &&
                                                oModelJSON.getData()[i].US_RUC === vectorOC[j].US_RUC &&
                                                oModelJSON.getData()[i].NUMERO_ORDEN === vectorOC[j].DE_NUMERO_ORDEN &&
                                                oModelJSON.getData()[i].POSICION_ORDEN === vectorOC[j].DE_POSICION &&
                                                vectorOC[j].DE_FLAC !== "") {
                                                llave.FLAC = "X";
                                            }
                                        }

                                        if (fecha1 !== "") {
                                            fechaRegistro = fechaRegistro.split("-");
                                            fechaRegistro = fechaRegistro[0] + "" + fechaRegistro[1] + "" + fechaRegistro[2];
                                            fechaRegistro = parseInt(fechaRegistro.toString(), 10);
                                            if (parseInt(fecha2, 10) >= fechaRegistro && parseInt(fecha1, 10) <= fechaRegistro) {
                                                vector.push(llave);
                                            }
                                        } else {
                                            vector.push(llave);
                                        }
                                    }

                                    var vectorFlac = [];
                                    var llaveFlac = {};
                                    if (asignacion) {
                                        for (var i = 0; i < vector.length; i++) {
                                            if (vector[i].FLAC !== "X") {
                                                llaveFlac = {};
                                                llaveFlac = vector[i];
                                                vectorFlac.push(llaveFlac);
                                            }
                                        }
                                        oModelMyParam.setProperty("/listReporteVale", vectorFlac);
                                    } else {
                                        oModelMyParam.setProperty("/listReporteVale", vector);
                                    }

                                    if (tipo === "M") {
                                        this.getView().byId("idTituloOrden").setText("Lista de Materiales (" + vector.length + ")");
                                        this.getView().byId("idListMaster1").removeSelections(true);
                                        this.getView().byId("idTableItemFacturasV").setVisible(true);
                                        this.getView().byId("idTableItemFacturasH").setVisible(false);
                                    } else {
                                        this.getView().byId("idTituloOrden").setText("Lista de Servicios (" + vector.length + ")");
                                        this.getView().byId("idListMaster1").removeSelections(true);
                                        this.getView().byId("idTableItemFacturasV").setVisible(false);
                                        this.getView().byId("idTableItemFacturasH").setVisible(true);
                                    }
                                    var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
                                    oProductDetail1PanelCabecera.setVisible(false);
                                    this.getView().byId("idDescargarPDF").setVisible(false);
                                    var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
                                    oProductDetail1PanelIconBar.setVisible(false);
                                    this.getView().byId("master1").setBusy(false);

                                }.bind(this),
                                error: function (oError) { }.bind(this)
                            });
                        }

                    }.bind(this),
                    error: function (oError) {
                        this.oGlobalStop10 = "N";
                        oModel2.setProperty("/listReporteVale", []);
                        this.getView().byId("idTituloOrden").setText("Lista de Vales (0)");
                        this.getView().byId("master1").setBusy(false);
                    }.bind(this)
                });
            } */

            /* var oThis = this;
            var oModel9 = oThis.getView().getModel("myParam");
            this.oGlobalStop10 = "S";
            this.oGlobalIteracion0 = "0";
            oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
            this.oEntrar = "N";
            while (this.oGlobalStop10 === "S") {
                $.ajax({
                    type: "GET",
                    async: false,
                    url: this.varTableURL + "/" + this.varTableT_ING_DET + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=(DE_TIPO eq '" + varTipo11 + "' or DE_TIPO eq '" + varTipo12 + "') and EM_RUC eq '" + usuarioRuc + "' and US_RUC eq '" + usuarioLogin + "' ",
                    success: function (response) {

                        var oDataHana = response.value;

                        console.log(oDataHana.length);
                        if (oDataHana.length !== 0) {

                            var oMatriz = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            var oVector = {};
                            if (oDataHana.length !== 0) {
                                for (var i = 0; i < oDataHana.length; i++) {
                                    oVector = {};
                                    oVector = oDataHana[i];
                                    oMatriz.push(oVector);
                                }
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", oMatriz);
                            } else {
                                oModel9.setProperty("/oListaVectorCabeceraDetalle", []);
                            }
                            console.log(oModel9.getProperty("/oListaVectorCabeceraDetalle"));

                            var oParametro10 = parseInt(this.oGlobalIteracion0, 10);
                            oParametro10 = oParametro10 + 1000;
                            this.oGlobalIteracion0 = oParametro10.toString();
                            console.log(this.oGlobalIteracion0);
                            this.oGlobalStop10 = "S";
                        } else {
                            this.oGlobalStop10 = "N";
                            this.oEntrar = "S";
                        }

                        if (this.oEntrar === "S") {
                            var oVectorCabeceraDetalle = oModel9.getProperty("/oListaVectorCabeceraDetalle");
                            console.log(new sap.ui.model.json.JSONModel(oVectorCabeceraDetalle));
                            var oModelJSON = new sap.ui.model.json.JSONModel(oVectorCabeceraDetalle);
                            var lenghtV = oModelJSON.getData().length;

                            var vector = [];
                            var llave = {};

                            for (var i = 0; i < lenghtV; i++) {
                                llave = {};
                                llave = oModelJSON.getData()[i];
                                vector.push(llave);
                            }
                            oModelMyParam.setProperty("/listReporteValeDetalle", vector);
                        }
                    }.bind(this),
                    error: function (oError) {
                        this.oGlobalStop10 = "N";
                    }.bind(this)
                });
            } */
        },

        formatTipoCargaAsignacion: function (flac) {

            if (flac === "") {
                return "img/BanderaVerde2.png";
            } else {
                return "img/BanderaAzul2.png";
            }
        },

        formatTipoCargaVisible: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                return true;
            } else {
                return false;
            }
        },
        descripcionProveedor: function (ruc) {
            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            var todosEmpresa = oModel.getProperty("/listaProveedoresRUC");
            var descripcion = "";
            for (var i = 0; i < todosEmpresa.length; i++) {
                if (todosEmpresa[i].codigo === ruc) {
                    descripcion = todosEmpresa[i].descripcion;
                }
            }
            return descripcion;
        },
        descripcionEmpresa: function (ruc) {
            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            var todosEmpresa = oModel.getProperty("/listaEmpresasRUC");
            var descripcion = "";
            for (var i = 0; i < todosEmpresa.length; i++) {
                if (todosEmpresa[i].codigo === ruc) {
                    descripcion = todosEmpresa[i].descripcion;
                }
            }
            return descripcion;
        },
        btnDescargarPDF: function () {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            let o_adjuntos = oModel.getProperty("/listReporteValeAdjuntos"); //20250916
            var varTblItemFacturasCabecera = oModel.getProperty("/listConsultaResumenFacturaCabecera");

            let o_id_adj = varTblItemFacturasCabecera.BUKRS + "-" + varTblItemFacturasCabecera.US_RUC + "-" + varTblItemFacturasCabecera.TIPO + "-" + varTblItemFacturasCabecera.DOC_ING + "-" + varTblItemFacturasCabecera.AZO;

            let o_exite = false;
            let o_id = "";
            o_adjuntos.forEach(reg => {
                if (reg.ID_DOC_ADJ === o_id_adj) {
                    o_exite = true;
                    o_id = reg.ID_ADJ;
                }
            });

            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            this.getView().setBusy(true);
            if (o_exite) {
                $.ajax({ //20250916
                    type: "GET",
                    url: "/dms/getAdj.php?ADJ=" + o_id + "" + "" + o_param_tipo_de_usuario,
                    success: function (response) {
                        var oModel = this.getView().getModel("myParam");
                        console.log(JSON.parse(response));
                        this.getView().setBusy(false);

                        var v_nombre_fichero = JSON.parse(response).DESC_ADJ;
                        var v_base64_descarga = JSON.parse(response).B64_ADJ;

                        if (v_base64_descarga === "") {
                            sap.m.MessageToast.show("No hay archivo adjunto para descargar.");
                            return;
                        }

                        var link = document.createElement("a");
                        link.href = "data:application/octet-stream;base64," + v_base64_descarga;
                        link.download = v_nombre_fichero;
                        link.click();

                        link.remove();
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.getView().setBusy(false);
                        var dialog = new sap.m.Dialog({
                            title: "Error",
                            type: "Message",
                            state: "Error",
                            icon: "sap-icon://add-document",
                            content: new sap.m.Text({
                                text: "Error al descargar el documento."
                            }),
                            beginButton: new sap.m.Button({
                                text: "Aceptar",
                                press: function () {
                                    dialog.close();
                                }.bind(this)
                            }),
                            afterClose: function () {
                                dialog.destroy();
                            }
                        });
                        dialog.open();
                    }.bind(this)
                });
            } else {
                this.getView().setBusy(false);
                sap.m.MessageToast.show("No se encontró ningún documento disponible para descargar.");
            }

            /* var varTblItemFacturasCabecera = oModel.getProperty("/listConsultaResumenFacturaCabecera");
            var varTblItemFacturasDetalle = oModel.getProperty("/listConsultaResumenFacturaDetalle");
            var fullHtml = "";
            if (varTblItemFacturasCabecera.TIPO === "M") {
                var header = this.getHeaderForm(varTblItemFacturasCabecera, varTblItemFacturasDetalle);
            } else {
                var header = this.getHeaderForm2(varTblItemFacturasCabecera, varTblItemFacturasDetalle);
            }
            fullHtml += header;

            // window.open(URL, name, specs, replace)
            var wind = window.open("", "prntExample");
            wind.document.write(fullHtml);
            setTimeout(function () {
                wind.print();
                wind.close();
            }, 1000); */
        },

        formatoFecha: function (fecha) {

            if (fecha.length === 8) {
                var varAno = fecha.substring(0, 4);
                var varMes = fecha.substring(4, 6);
                var varDia = fecha.substring(6, 8);

                var fechaNew = varAno + "-" + varMes + "-" + varDia;
            } else {
                var varAno = fecha.substring(0, 4);
                var varMes = fecha.substring(5, 7);
                var varDia = fecha.substring(8, 10);

                var fechaNew = varAno + "-" + varMes + "-" + varDia;
            }
            return fechaNew;
        },

        getHeaderForm: function (modelData, modelDataDet) {

            var varCENTROV = "";
            if (modelData.CENTROV === null || modelData.CENTROV === undefined) {
                varCENTROV = "";
            } else {
                varCENTROV = modelData.CENTROV;
            }

            var varCOMPRADORS = "";
            if (modelData.COMPRADORS === null) {
                varCOMPRADORS = "";
            } else {
                varCOMPRADORS = modelData.COMPRADORS;
            }

            var varREFERENCIA = "";
            if (modelData.REFERENCIA === null || modelData.REFERENCIA === undefined) {
                varREFERENCIA = "";
            } else {
                varREFERENCIA = modelData.REFERENCIA;
            }

            var varNON_CENTRO = "";
            if (modelData.NON_CENTRO === null || modelData.NON_CENTRO === undefined) {
                varNON_CENTRO = "";
            } else {
                varNON_CENTRO = modelData.NON_CENTRO;
            }

            var cadenaHTML = "<p>&nbsp;</p>" +
                "<p align='center'><strong>INGRESO DE ENTRADA DE MERCANCIAS</strong></p>" +
                "<p>&nbsp;</p>" +

                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td>" +
                "<div style='float:left;margin-left:25px;margin-right:50px;'>" +
                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td><b>Fecha de impresión: </b></td>" +
                "<td>" + modelData.FEC_RECEPCIONNEW + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Número: </b></td>" +
                "<td>" + modelData.DOC_MATERIAL + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Centro: </b></td>" +
                "<td>" + varCENTROV + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Proveedor: </b></td>" +
                "<td>" + modelData.US_RUC + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Comprador: </b></td>" +
                "<td>" + varCOMPRADORS + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Referencia: </b></td>" +
                "<td>" + varREFERENCIA + "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</div>" +
                "</td>" +
                "<td>" +
                "<div style='float:right;margin-left:25px;margin-right:1px;'>" +
                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td><b>Fecha: </b></td>" +
                "<td>" + modelData.FEC_RECEPCIONNEW + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Orden Compra: </b></td>" +
                "<td>" + modelData.NUMERO_ORDEN + " / " + modelData.POSICION_ORDEN + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Denominación: </b></td>" +
                "<td>" + varNON_CENTRO + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Denominación: </b></td>" +
                "<td>" + this.descripcionProveedor(modelData.US_RUC) + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Guía de remisión: </b></td>" +
                "<td>" + modelData.GUIA_REMISION + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><p>&nbsp;</p></td>" +
                "<td><p>&nbsp;</p></td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</div>" +
                "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +

                "<p>&nbsp;</p>" +
                "<table style='border:1px solid black;border-collapse:collapse;'>" +
                "<tbody>" +
                "<tr>" +
                "<td style='border:1px solid black;margin:7px;width:24px;'>" +
                "<p><strong>Nro</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:76px;'>" +
                "<p><strong>C&oacute;d. Material</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:188px;'>" +
                "<p><strong>Descripci&oacute;n</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:66px;'>" +
                "<p><strong>Lote</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:53px;'>" +
                "<p><strong>Almac&eacute;n</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:64px;'>" +
                "<p><strong>Ubicaci&oacute;n</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:57px;'>" +
                "<p><strong>Cantidad</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:37px;'>" +
                "<p><strong>UM</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:63px;'>" +
                "<p><strong>Nro Sol</strong></p>" +
                "</td>" +
                "<td style='border:1px solid black;margin:7px;width:126px;'>" +
                "<p><strong>Nota de Recepci&oacute;n</strong></p>" +
                "</td>" +
                "</tr>";

            for (var i = 0; i < modelDataDet.length; i++) {

                var varLOTE = "";
                if (modelDataDet[i].LOTE === null) {
                    varLOTE = "";
                } else {
                    varLOTE = modelDataDet[i].LOTE;
                }

                var varALMACEN = "";
                if (modelDataDet[i].ALMACEN === null) {
                    varALMACEN = "";
                } else {
                    varALMACEN = modelDataDet[i].ALMACEN;
                }

                var varUBICACION = "";
                if (modelDataDet[i].UBICACION === null) {
                    varUBICACION = "";
                } else {
                    varUBICACION = modelDataDet[i].UBICACION;
                }

                var varNROSOLICITU = "";
                if (modelDataDet[i].NROSOLICITU === null) {
                    varNROSOLICITU = "";
                } else {
                    varNROSOLICITU = modelDataDet[i].NROSOLICITU;
                }

                var varNOTA_RECEPCION = "";
                if (modelDataDet[i].NOTA_RECEPCION === null) {
                    varNOTA_RECEPCION = "";
                } else {
                    varNOTA_RECEPCION = modelDataDet[i].NOTA_RECEPCION;
                }

                cadenaHTML += "<tr>" +
                    "<td style='border:1px solid black;margin:7px;width: 24px;'>" +
                    "<p>" + modelDataDet[i].DE_POSICION + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:76px;'>" +
                    "<p>" + modelDataDet[i].COD_ITEM + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:188px;'>" +
                    "<p>" + modelDataDet[i].DE_DESCRIPCION + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:66px;'>" +
                    "<p>" + varLOTE + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:53px;'>" +
                    "<p>" + varALMACEN + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:64px;'>" +
                    "<p>" + varUBICACION + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:57px;'>" +
                    "<p>" + modelDataDet[i].DE_CANTIDAD + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:37px;'>" +
                    "<p>" + modelDataDet[i].DE_MONEDA + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:63px;'>" +
                    "<p>" + varNROSOLICITU + "</p>" +
                    "</td>" +
                    "<td style='border:1px solid black;margin:7px;width:126px;'>" +
                    "<p>" + varNOTA_RECEPCION + "</p>" +
                    "</td>" +
                    "</tr>";

            }
            cadenaHTML += "</tbody>" +
                "</table>" +
                "<p>&nbsp;</p>" +
                "<p>&nbsp;</p>" +
                "<p></p>" +
                "<p>Emisor:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u>&nbsp;&nbsp;&nbsp;&nbsp; V&deg;B&deg; Almac&eacute;n:&nbsp; &nbsp;<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u>&nbsp;</p>" +
                "<p>Denominaci&oacute;n:&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;Proveedor:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <u> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u></p>";
            return cadenaHTML;
        },
        getHeaderForm2: function (modelData, modelDataDet) {

            var oModel = this.getView().getModel("myParam");

            var usuarioLogin2 = oModel.getProperty("/usuarioLogin2");

            var varRUC = oModel.getProperty("/usuarioRuc").toString();

            /////////////// LOGO DEL REPORTE ////////////////
            var modulePath = "";
            var ancho = "";
            var altura = "";
            if (varRUC === "20131565659") { //LOGO_TALSA
                modulePath = "./img/LOGO_TALSA.jpg";
                ancho = "55.6";
                altura = "90.35";
            } else if (varRUC === "20373626466") { //LOGO_INVERSIO_ES_JORDIE
                modulePath = "./img/LOGO_INVERSIO_ES_JORDIE.jpg";
                ancho = "136.5";
                altura = "72.02";
            } else if (varRUC === "20480943687") { //logoAVO
                modulePath = "./img/logoAVO.jpg";
                ancho = "83.04";
                altura = "76.8";
            } else if (varRUC === "20540029041") { //
                modulePath = "";
                ancho = "0";
                altura = "0";
            } else if (varRUC === "20603635826") { //LOGO_Talsa_Agro_export
                modulePath = "./img/LOGO_Talsa_Agro_export.jpg";
                ancho = "125.8";
                altura = "77.76";
            }

            //var modulePath = "./img/logo.jpg";
            // var imgenFirma = "./img/firmaEjemplo.jpg";
            var imgenFirma = "";

            ////////////////////////////// DE_DIRECCION ////////////////////////

            var varDE_DIRECCION = modelData.DIRECCION;
            //var varDE_DIRECCION = "Jose Villacorta|Supervisor|Administrativa";

            if (varDE_DIRECCION !== "" && varDE_DIRECCION !== null && varDE_DIRECCION !== undefined) {
                var vartxt1 = "";
                var vectortxt1 = [];
                var llavetxt1 = {};
                for (var k = 0; k < varDE_DIRECCION.length; k++) {
                    if (varDE_DIRECCION.substring(k, k + 1) !== "|") {
                        vartxt1 = vartxt1 + varDE_DIRECCION.substring(k, k + 1);
                    }
                    if (varDE_DIRECCION.substring(k, k + 1) === "|" || k === varDE_DIRECCION.length - 1) {
                        llavetxt1 = {};
                        llavetxt1.Dato = vartxt1;
                        vectortxt1.push(llavetxt1);
                        vartxt1 = "";
                    }
                }

                var varNombre = vectortxt1[0].Dato;
                var varCargo = vectortxt1[1].Dato;
                var varArea = vectortxt1[2].Dato;
            }

            ////////////////////////////////////////////////////////////////////

            ////////////////////////////// USUARIO /////////////////////////////

            var varUSUARIO = modelData.USUARIO;
            //var varUSUARIO = "JVILLACORTA";

            if (varUSUARIO !== "" && varUSUARIO !== null && varUSUARIO !== undefined) {
                var varImagenFirma = this.getFirma(varUSUARIO);

                var varImagenFirmaEstruc = varImagenFirma[0].varLinkFirma;
                var varImagenFirmaAncho = varImagenFirma[0].ancho;
                var varImagenFirmaAltura = varImagenFirma[0].altura;
            }

            ////////////////////////////////////////////////////////////////////

            var contenido = "<hr/><div>" +

                "<H3 align='center'><u>CONFORMIDAD DE SERVICIO (HES)</u></H3>" +

                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td>" +
                "<div style='float:left;margin-left:25px;margin-right:15px;'>" +
                "<Img src=" + modulePath + " width='" + ancho + "' height='" + altura + "'/>" +
                "<p></p>" +
                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td><b>Proveedor: </b></td>" +
                "<td>" + modelData.US_RUC + "-" + this.descripcionProveedor(modelData.US_RUC) + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>RUC: </b></td>" +
                "<td>" + modelData.EM_RUC + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Doc. Proveedor: </b></td>" +
                "<td>" + modelData.DOC_PROVEEDOR + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Usuario: </b></td>" +
                "<td>" + usuarioLogin2 + "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</div>" +
                "</td>" +
                "<td>" +
                "<div style='float:right;margin-right:25px;'>" +
                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td><b>Fec. Recepción: </b></td>" +
                "<td>" + modelData.FEC_RECEPCION + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>N° Recepción: </b></td>" +
                "<td>" + modelData.HOJA_ENTRADA + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>N° Orden de Compra: </b></td>" +
                "<td>" + modelData.NUMERO_ORDEN + " / " + modelData.POSICION_ORDEN + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>N° Contrato: </b></td>" +
                "<td>" + modelData.NRO_CONTRATO + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Comprador: </b></td>" +
                "<td>" + modelData.COMPRADORS + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td><b>Centro: </b></td>" +
                "<td>" + modelData.CENTROS + "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</div>" +
                "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +

                "<p></p>" +
                "<p></p>" +
                "<div style='float:left;margin-left:50px;'>" +
                "<p>Doy conformidad que los trabajos solicitados fueron realizados:</p>" +
                "</div>" +

                "<p></p>" +
                "<div style='float:left;margin-left:25px;margin-right:25px;'>" +
                "<table style='width:700px;border:1px solid black;border-collapse:collapse;' align='center'>" +
                "<thead>" +
                "<tr>" +
                "<th style='border:1px solid black;'>" +
                "<h4>N°</h4>" +
                "</th>" +
                "<th style='border:1px solid black;'>" +
                "<h4>Servicio</h4>" +
                "</th>" +
                "<th style='border:1px solid black;'>" +
                "<h4>Descripción</h4>" +
                "</th>" +
                "<th style='border:1px solid black;'>" +
                "<h4>Cantidad</h4>" +
                "</th>" +
                "<th style='border:1px solid black;'>" +
                "<h4>UM</h4>" +
                "</th>" +
                "<th style='border:1px solid black;'>" +
                "<h4>Solicitud</h4>" +
                "</th>" +
                "</tr>" +
                "</thead>" +
                "<tbody>";
            for (var i = 0; i < modelDataDet.length; i++) {
                contenido += "<tr>" +
                    "<td style='border:1px solid black;' align='center'>" + this.formatoNoNull(modelDataDet[i].DE_POS_DOC_MATERIAL) +
                    "</td>" +
                    "<td style='border:1px solid black;' align='center'>" + this.formatoNoNull(modelDataDet[i].DE_NUM_SERVICIO) + "</td>" +
                    "<td style='border:1px solid black;' align='left'>" + this.formatoNoNull(modelDataDet[i].DE_DESCRIPCION) + "</td>" +
                    "<td style='border:1px solid black;' align='center'>" + this.formatoNoNull(modelDataDet[i].DE_CANTIDAD) + "</td>" +
                    "<td style='border:1px solid black;' align='center'>" + this.formatoNoNull(modelDataDet[i].DE_MONEDA) + "</td>" +
                    "<td style='border:1px solid black;' align='center'>" + this.formatoNoNull(modelDataDet[i].SOLICITUDS) + "</td>" +
                    "</tr>";
            }
            contenido += "</tbody>" +
                "</table>" +
                "<p></p>" +
                "<p></p>" +
                "<p></p>" +
                "</div>" +

                "<div style='float:left;margin-left:25px;margin-right:25px;'>" +
                "<p>El cumplimiento del servicio ha sido evaluado de acuerdo a los requerimientos indicados en la Orden de Compra y/o el contrato, por el cual se adjunta esta Hoja de Conformidad a la factura/comprobante emitida por el proveedor.</p>" +
                "</div>" +

                "<div style='float:left;margin-left:70px;margin-right:25px;'>" +
                "<table style='border:1px solid black;border-collapse:collapse;'>" +
                "<tbody>" +
                "<td style='border:1px solid black;margin:7px;width:150px;' align='left'>Factura / RxH N°</td>" +
                "<td style='border:1px solid black;margin:7px;width:450px;' align='center'></td>" +
                "</tbody>" +
                "</table>" +
                "</div>" +

                "<div style='float:left;margin-left:25px;margin-right:25px;'>" +
                "<p></p>" +
                "<p></p>" +
                "<p></p>" +
                "<p></p>" +
                "<table style='width:700px;border:1px solid black;border-collapse:collapse;'>" +
                "<tbody>" +
                "<td style='border:1px solid black;margin:3px;' align='left'>Observaciones: </td>" +
                "</tbody>" +
                "</table>" +
                "<p></p>" +
                "</div>" +

                "<div style='float:left;margin-left:25px;margin-right:25px;'>" +
                "<p></p>" +
                "<p></p>" +
                "<p></p>" +
                "<p></p>" +
                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td>" +
                "<h4>Elaborado por:</h4>" +
                "<table style='width:300px;border:1px solid black;border-collapse:collapse;'>" +
                "<tbody>" +
                "<tr>" +
                "<td style='border:1px solid black;width:100px;height:60px;'>Firma:</td>" +
                "<td style='border:1px solid black;width:200px;'></td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:100px;'>Nombre:</td>" +
                "<td style='border:1px solid black;width:200px;'></td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:100px;'>Cargo:</td>" +
                "<td style='border:1px solid black;width:200px;'></td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:100px;'>Área:</td>" +
                "<td style='border:1px solid black;width:200px;'></td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</td>" +
                "<td>" +
                "<h4 style='margin-left:30px;'>Aprobado por:</h4>" +
                "<table style='width:300px;border:1px solid black;border-collapse:collapse;margin-left:30px;'>" +
                "<tbody>" +
                "<tr>" +
                "<td style='border:1px solid black;width:100px;height:60px;'>Firma:</td>" +
                "<td style='border:1px solid black;width:200px;' align='center'>" +
                "<Img src=" + varImagenFirmaEstruc + " width='" + varImagenFirmaAncho + "px' height='" + varImagenFirmaAltura + "px'/>" +
                "</td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:100px;'>Nombre:</td>" +
                "<td style='border:1px solid black;width:200px;'>" + varNombre + "</td>" +
                //"<td style='border:1px solid black;width:200px;'>Luis Suyo</td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:100px;'>Cargo:</td>" +
                "<td style='border:1px solid black;width:200px;'>" + varCargo + "</td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:100px;'>Área:</td>" +
                "<td style='border:1px solid black;width:200px;'>" + varArea + "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "<p></p>" +
                "</div>" +

                "<div style='float:left;margin-left:25px;margin-right:25px;'>" +
                "<p></p>" +
                "<p></p>" +
                "<p></p>" +
                "<p></p>" +
                "<table>" +
                "<tbody>" +
                "<tr>" +
                "<td>" +
                "<h4>Entregado por:</h4>" +
                "<table style='width:500px;border:1px solid black;border-collapse:collapse;'>" +
                "<tbody>" +
                "<tr>" +
                "<td style='border:1px solid black;width:150px;height:60px;'>Firma:</td>" +
                "<td style='border:1px solid black;width:350px;'></td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:150px;'>Nombre:</td>" +
                "<td style='border:1px solid black;width:350px;'></td>" +
                "</tr>" +
                "<tr>" +
                "<td style='border:1px solid black;margin-bottom:60px;width:150px;'>Cargo:</td>" +
                "<td style='border:1px solid black;width:350px;'></td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</td>" +
                "</tr>" +
                "</tbody>" +
                "</table>" +
                "</div>" +

                "</div>";

            return contenido;
        },

        formatoNoNull: function (dato) {

            if (dato !== null && dato !== undefined && dato !== "") {
                return dato;
            } else {
                return " ";
            }
        },

        getFirma: function (codigo) {

            var vector = [];
            var llave = {};

            if (codigo === "JVILLACORTA") {
                llave = {};
                llave.varLinkFirma = "./firmas/Jose_V.jpg";
                llave.ancho = "66.72";
                llave.altura = "63.84";
            } else if (codigo === "MLOPEZ") {
                llave = {};
                llave.varLinkFirma = "./firmas/FIRMA_MARTIN_LOPEZ.jpg";
                llave.ancho = "11.36";
                llave.altura = "48.48";
            } else if (codigo === "HCASTILLO") {
                llave = {};
                llave.varLinkFirma = "./firmas/FIRMA_HILVIO_CASTILLO.jpg";
                llave.ancho = "104.4";
                llave.altura = "66.8";
            } else if (codigo === "JMEJIA") {
                llave = {};
                llave.varLinkFirma = "./firmas/FIRMA_JOHANA_MEJIA.jpg";
                llave.ancho = "111.09";
                llave.altura = "64.17";
            } else if (codigo === "FVILLANUEVA") {
                llave = {};
                llave.varLinkFirma = "./firmas/Fanny.jpg";
                llave.ancho = "137.16";
                llave.altura = "70.2";
            } else if (codigo === "LZECEVIC") {
                llave = {};
                llave.varLinkFirma = "./firmas/Lucas2.jpg";
                llave.ancho = "219.06";
                llave.altura = "114.48";
            } else if (codigo === "LVARGAS") {
                llave = {};
                llave.varLinkFirma = "./firmas/Laura.jpg";
                llave.ancho = "96";
                llave.altura = "128";
            }
            vector.push(llave);

            return vector;
        },

        dialogResInfoOrdenCompra: function (varOrden, varNombre, varCorreo, varTelefono) {

            var oDialog = new sap.m.Dialog({
                icon: 'sap-icon://key-user-settings',
                title: "Información de orden de compra: " + varOrden,
                resizable: true,
                draggable: true,
                contentWidth: "500px",
                type: "Message",
                content: [
                    new sap.m.Label({
                        text: "Por favor comunicarse con:",
                        width: "100%"
                    }),
                    new sap.m.ToolbarSpacer({}),
                    new sap.m.Label({
                        text: "",
                        width: "100%"
                    }),
                    /*new sap.m.Label({
                        text: "Nombre:",
                        width: "25%"
                    }),*/
                    new sap.ui.core.Icon({
                        src: "sap-icon://employee",
                        tooltip: "Nombre",
                        width: "10%"
                    }).addStyleClass("styleIcon"),
                    new sap.m.Input({
                        id: "idResOrdenCompraNombre",
                        type: "Text",
                        editable: false,
                        width: "90%",
                        value: varNombre
                    }),
                    new sap.m.ToolbarSpacer({}),
                    /*new sap.m.Label({
                        text: "Correo:",
                        width: "25%"
                    }),*/
                    new sap.ui.core.Icon({
                        src: "sap-icon://email",
                        tooltip: "Correo",
                        width: "10%"
                    }).addStyleClass("styleIcon"),
                    new sap.m.Input({
                        id: "idResOrdenCompraCorreo",
                        type: "Text",
                        editable: false,
                        width: "90%",
                        value: varCorreo
                    }),
                    new sap.m.ToolbarSpacer({}),
                    /*new sap.m.Label({
                        text: "Telefono:",
                        width: "25%"
                    }),*/
                    new sap.ui.core.Icon({
                        src: "sap-icon://phone",
                        tooltip: "Telefono",
                        width: "10%"
                    }).addStyleClass("styleIcon"),
                    new sap.m.Input({
                        id: "idResOrdenCompraTelefono",
                        type: "Text",
                        editable: false,
                        width: "90%",
                        value: varTelefono
                    })
                ],
                endButton: new sap.m.Button({
                    text: 'OK',
                    icon: 'sap-icon://accept',
                    press: function () {
                        oDialog.close();
                        oDialog.destroy();
                    }.bind(this)
                }),
                afterClose: function () {
                    oDialog.destroy();
                },
            });
            oDialog.open();
        },
        onPress_logout: function () { window.location.replace('./logout'); },
    });
});