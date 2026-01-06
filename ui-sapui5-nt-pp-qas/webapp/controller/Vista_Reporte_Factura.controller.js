sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/unified/FileUploader",
    "sap/m/MessageToast",
    "sap/m/UploadCollectionParameter"
], function (Controller, JSONModel, FileUploader, MessageToast, UploadCollectionParameter) {
    "use strict";

    return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Reporte_Factura", {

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

        contPos: 0,
        contOC: 0,
        contDoc: 0,

        varContTabla1: 0,
        varContTabla2: 0,
        varContTabla3: 0,
        varContTabla4: 0,
        varContTabla5: 0,
        varEstado1: "V",
        varEstado2: "V",
        varEstado3: "V",
        varEstado4: "V",
        varObjeto1: "",
        token: "",

        onInit: function () {
            this.getRouter().getRoute("Vista_Reporte_Factura").attachMatched(this._onRouteMatched, this);
            this.getView().addStyleClass("sapUiSizeCompact");
            this.getView().byId("idTableItemFacturas").setSelectionMode("Single");
            this.getView().byId("idTableItemFacturas").setSelectionBehavior("RowOnly");
            this.getView().byId("idEliminar").addStyleClass("miIconoBlanco");
            //this.getView().byId("idLogOff").addStyleClass("miIconoBlanco");
            this.getView().byId("idNavMenu").addStyleClass("miIconoBlanco");
            this.getView().byId("idFilter").addStyleClass("miIconoBlanco");
            this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
            this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");
        },

        f_obtener_numero_serie_factura: function (s_nombre, s_separador) {

            var varNumFactura = s_nombre;
            var varProductstxt = "";
            var vectorProductstxt = [];
            var llaveProductstxt = {};
            for (var k = 0; k < varNumFactura.length; k++) {
                if (varNumFactura.substring(k, k + 1) !== s_separador) {
                    varProductstxt = varProductstxt + varNumFactura.substring(k, k + 1);
                }
                if (varNumFactura.substring(k, k + 1) === s_separador || k === varNumFactura.length - 1) {
                    llaveProductstxt = {};
                    llaveProductstxt.Dato = varProductstxt;
                    vectorProductstxt.push(llaveProductstxt);
                    varProductstxt = "";
                }
            }

            return vectorProductstxt;
        },

        f_anadir_ceros: function (s_valor) {

            var o_respuesta = "";

            if (s_valor.length === 1) {
                o_respuesta = "0000000" + s_valor;
            } else if (s_valor.length === 2) {
                o_respuesta = "000000" + s_valor;
            } else if (s_valor.length === 3) {
                o_respuesta = "00000" + s_valor;
            } else if (s_valor.length === 4) {
                o_respuesta = "0000" + s_valor;
            } else if (s_valor.length === 5) {
                o_respuesta = "000" + s_valor;
            } else if (s_valor.length === 6) {
                o_respuesta = "00" + s_valor;
            } else if (s_valor.length === 7) {
                o_respuesta = "0" + s_valor;
            } else if (s_valor.length === 8) {
                o_respuesta = "" + s_valor;
            }

            return o_respuesta;
        },

        pressDocumento: function (evt) {
            /*var oHeaders = { 'X-CSRF-Token': this.token };
            var objeto = evt.getSource().getBindingContext("myParam").getObject();
            var filename = objeto.NOMBRE_DOC;
            //var uri = "/DOCUMENT/6d47b482a30ca504bfdf66d5/root/" + filename;
            var uri = "" + this.varTableDocument + "/" + filename;
            console.log(objeto);
            console.log(uri);
            $.ajax("" + this.varTableDocumentConsultar + "" + filename, {
                method: 'GET',
                headers: oHeaders,
                success: function (response) {
                    console.log(response);
                    response = response.toString();
                    response = response.split("<t1>");
                    response = response[1];
                    response = response.split("</t1>");
                    response = response[0];
                    var vectorReg = response.split("|");
                    console.log(vectorReg);
                    if (vectorReg.length > 1) {
                        var link = document.createElement("a");
                        link.download = filename;
                        link.href = uri;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    } else {
                        sap.m.MessageToast.show("No existe el documento " + filename + ".");
                    }
                }.bind(this),
                error: function (err) {
                    console.log(err);
                    sap.m.MessageToast.show("No se pudo eliminar el documento " + filename + ".");

                }.bind(this)
            });*/
            var objeto = evt.getSource().getBindingContext("myParam").getObject();
            console.log(objeto);

            var v_nombre_fichero = objeto.NOMBRE_DOC;
            var v_base64_descarga = objeto.B64_ADJ;

            if (v_base64_descarga === "") {
                sap.m.MessageToast.show("No hay archivo adjunto para descargar.");
                return;
            }

            // Crear un enlace temporal para descargar el archivo
            var link = document.createElement("a");
            //link.href = "data:" + sMimeType + ";base64," + sBase64;
            link.href = "data:application/octet-stream;base64," + v_base64_descarga;
            //link.download = sFileName;
            link.download = v_nombre_fichero;
            link.click();

            // Limpieza
            link.remove();
        },

        handleTitlePress: function (evt) {
            var factura = this.getView().byId("ohFac").getBindingContext("myParam").getObject().ID_FACTURA;

            var filename = factura + ".xml";
            //var uri = "/DOCUMENT/6d47b482a30ca504bfdf66d5/root/" + filename;
            //var uri = "" + this.varTableDocument + "/" + filename;
            /* var uri = "/dms/" + filename; //MM-AJUSTES-20250603
            var link = document.createElement("a");
            link.download = filename;
            link.href = uri;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link); */

            // PARAMETRO SOLO PARA ADMIN
            var oModel = this.getView().getModel("myParam");
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            this.getView().setBusy(true); //MM-AJUSTES-20250603
            $.ajax({ //MM-AJUSTES-20250603
                type: "GET",
                url: "/dms/getAdj.php?ADJ=" + filename + "" + "" + o_param_tipo_de_usuario,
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

                    // Crear un enlace temporal para descargar el archivo
                    var link = document.createElement("a");
                    //link.href = "data:" + sMimeType + ";base64," + sBase64;
                    link.href = "data:application/octet-stream;base64," + v_base64_descarga;
                    //link.download = sFileName;
                    link.download = v_nombre_fichero;
                    link.click();

                    // Limpieza
                    link.remove();
                }.bind(this),
                error: function (oError) {
                    console.log(oError);
                    this.getView().setBusy(false);
                }.bind(this)
            });
        },

        obtenerErrorOdata2: function (response, titulo2, mensaje2) {
            var clistErroresSubTitulo = "";
            var clistErroresTitulo = "";
            try {
                var responseText = response.responseText;
                var parser = new DOMParser();
                var xmlDoc = parser.parseFromString(responseText, "text/xml");
                var message = xmlDoc.getElementsByTagName("error")[0].textContent;
                clistErroresTitulo = "(" + response.statusCode + ") " + response.statusText;
                clistErroresSubTitulo = message;
            } catch (err) {
                clistErroresTitulo = titulo2;
                clistErroresSubTitulo = mensaje2;
            }
            var dialog = new sap.m.Dialog({
                title: clistErroresTitulo,
                type: "Message",
                state: "Error",
                icon: "sap-icon://add-document",
                content: new sap.m.Text({
                    text: clistErroresSubTitulo.toString()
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

        },
        getRouter: function () {

            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        onSearchFac: function (oEvt) {

            var aFilters = [];
            var sQuery = oEvt.getSource().getValue();
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
            }

            // Actualiza la lista
            var list = this.byId("idListMaster1");
            var binding = list.getBinding("items");
            binding.filter(aFilters, "Application");
        },
        onSearchObjeto: function (oEvt) {

            var aFilters = [];
            var sQuery = oEvt.getSource().getValue();
            if (sQuery && sQuery.length > 0) {
                var filter = new sap.ui.model.Filter("NOMBRE_DOC", sap.ui.model.FilterOperator.Contains, sQuery);
                aFilters.push(filter);
            }

            // Actualiza la lista
            var list = this.byId("idListDocumentos");
            var binding = list.getBinding("items");
            binding.filter(aFilters, "Application");
        },
        _onRouteMatched: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);
            this.getView().byId("idTextoSociedad").setText(oModel.getProperty("/textoSociedadVistas"));
            this.getView().byId("productInput").setText(oModel.getProperty("/textoProveedorVistas"));
            this.getView().byId("productInputEstan").setText(oModel.getProperty("/textoProveedorVistas"));
            console.log(oModel.getProperty("/listTipoDeUsuario"))
            console.log(oModel.getProperty("/listTipoDeUsuarioID"))
            console.log(oModel.getProperty("/usuarioLoginID"))
            // Tablas
            this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
            this.varTableDocumentConsultar = oModel.getProperty("/listTablasOData/clistTablasODataDocumentConsultar");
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

            oModel.setProperty("/usuarioLogin", oModel.getProperty("/listUsuario"));
            console.log(oModel.getProperty("/usuarioLogin"));

            var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
            oProductDetail1PanelCabecera.setVisible(false);
            this.getView().byId("idEliminar").setVisible(false);
            var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
            oProductDetail1PanelIconBar.setVisible(false);
            this.getView().byId("idErrores").setVisible(false);
            this.inicioListaFacturas();

            this.varContTabla1 = 0;
            this.varContTabla2 = 0;
            this.varContTabla3 = 0;
            this.varContTabla4 = 0;
            this.varContTabla5 = 0;
            this.varEstado1 = "V";
            this.varEstado2 = "V";
            this.varEstado3 = "V";
            this.varEstado4 = "V";
            this.varObjeto1 = "";
        },
        btnBuscarItem: function (oEvent) {
            // Llamar modelo
            var myParam = this.getView().getModel("myParam");

            // Obtener los datos del Item selecconados
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var factura = oContext.getObject();
            this.factura1 = oContext.getObject();

            // Obtener el ID principal de lo seleccionado
            var valObject = oContext.getPath();
            var pathFacturaItem = valObject;
            var vector = [];
            var llaveSeleccionada = {};
            llaveSeleccionada.POS = myParam.getProperty(valObject + "/POS_FACTURA");
            llaveSeleccionada.COD = myParam.getProperty(valObject + "/CODIGO");
            llaveSeleccionada.MATERIAL = myParam.getProperty(valObject + "/DESCRIPCION");
            llaveSeleccionada.NETO = myParam.getProperty(valObject + "/PRECIO_NETO");
            vector.push(llaveSeleccionada);
            myParam.setProperty("/facturaSeleccionada", vector);

            var oTable = new sap.ui.table.Table({
                visibleRowCount: 1,
                alternateRowColors: true,
                selectionMode: "None",
                width: "60.5rem",
                rows: "{/facturaSeleccionada}"
            });
            oTable.addColumn(new sap.ui.table.Column({
                width: "10rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Posición" }),
                template: new sap.m.Text({ text: "{POS}" })
            }));
            oTable.addColumn(new sap.ui.table.Column({
                width: "10rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Código" }),
                template: new sap.m.Text({ text: "{COD}" })
            }));
            oTable.addColumn(new sap.ui.table.Column({
                width: "10rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Importe sin IGV" }),
                template: new sap.m.Text({ text: "{TOTALSINUGV}" })
            }));
            oTable.addColumn(new sap.ui.table.Column({
                width: "10rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Importe con IGV" }),
                template: new sap.m.Text({ text: "{NETO}" })
            }));
            oTable.addColumn(new sap.ui.table.Column({
                width: "20rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Descripción del material" }),
                template: new sap.m.Text({ text: "{MATERIAL}" })
            }));
            oTable.setModel(myParam);

            var oTableItem = new sap.ui.table.Table({
                visibleRowCount: 5,
                alternateRowColors: true,
                selectionMode: "None",
                width: "70.3rem",
                rows: "{/clistItemsOrdenCompra}",
                noData: [
                    new sap.m.Text({
                        text: "Sin vales de ingreso asignados."
                    })
                ]
            });
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "7rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "Fecha Ingreso"
                }),
                template: new sap.m.Text({
                    text: "{FEC_VALE}"
                })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "20rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "Material"
                }),
                template: new sap.ui.layout.VerticalLayout({
                    width: "100%",
                    content: [
                        new sap.m.Text({
                            text: "{DESCRIPCION}"
                        }), new sap.m.Text({
                            text: "{VALE_NUM}"
                        })
                    ]
                })

            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "6rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "O.C."
                }),
                template: new sap.m.Text({
                    text: "{OC_NUMERO_ORDEN}"
                })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "5rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "Posición"
                }),
                template: new sap.m.Text({
                    text: "{DE_POSICION}"
                })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "8rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "Documento/H.E.S."
                }),
                template: new sap.m.Text({
                    text: "{VALE}"
                })
            }));

            oTableItem.addColumn(new sap.ui.table.Column({
                width: "8rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "Guía remisión"
                }),
                template: new sap.m.Text({
                    text: "{GUIA_REMISION}"
                })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "7rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "Cantidad"
                }),
                template: new sap.m.ObjectNumber({
                    number: "{CANTIDAD}"
                })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "9rem",
                hAlign: "Center",
                label: new sap.m.Text({
                    text: "Importe sin IGV"
                }),
                template: new sap.m.ObjectNumber({
                    number: "{PRECIO_ING}",
                    unit: "{UND_MED}"
                })
            }));

            oTableItem.setModel(myParam);

            var oTableSubTotal = new sap.ui.table.Table({
                id: "idTableTotal",
                visibleRowCount: 1,
                alternateRowColors: true,
                selectionMode: "None",
                columnHeaderVisible: false,
                width: "70.3rem",
                rows: "{/subTotal}"
            });

            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem",
                hAlign: "Left",
                template: new sap.m.Text({
                    text: ""
                })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "20rem",
                hAlign: "Left",
                template: new sap.m.Text({
                    text: ""
                })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "8rem",
                hAlign: "Left",
                template: new sap.m.Text({
                    text: ""
                })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "5rem",
                hAlign: "Left",
                template: new sap.m.Text({
                    text: ""
                })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "6rem",
                hAlign: "Left",
                template: new sap.m.Text({
                    text: ""
                })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "8rem",
                hAlign: "Left",
                template: new sap.m.Text({
                    text: ""
                })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem",
                hAlign: "Left",
                template: new sap.m.Label({
                    text: "Total",
                    design: "Bold"
                })
            }));

            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem",
                hAlign: "Left",
                template: new sap.m.ObjectStatus({
                    text: "{total}",
                    state: "Information"
                })
            }));
            oTableSubTotal.setModel(myParam);

            // var varPosicionFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaPosicion");
            // var varCodigoFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaCodigo");
            // var varDescripcionFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaDescripcion");
            // var varValortotalNetoFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaValortotalNetoXItem");

            var hbox = new sap.m.HBox({
                justifyContent: "Center",
                width: "100%"
            });
            hbox.addItem(oTable);
            var oDialogSelectItems = new sap.m.Dialog("idDialogSelectItems", {

                title: "Detalle de asignación",
                icon: "sap-icon://menu",
                contentWidth: "auto",
                resizable: true,
                draggable: true,
                type: "Message",
                content: [
                    hbox,
                    new sap.m.Toolbar({
                        width: "100%",
                        content: [
                            new sap.m.Label({
                                design: "Bold",
                                text: "Tabla de asignación por documento de ingreso"
                            }),
                            new sap.m.ToolbarSpacer({})

                        ]
                    }),

                    oTableItem,
                    oTableSubTotal
                ],
                endButton: new sap.m.Button({
                    text: 'Aceptar',
                    type: 'Transparent',
                    icon: 'sap-icon://accept',
                    press: function () {

                        myParam.setProperty("/clistItemsOrdenCompra", []);
                        myParam.setProperty("/subTotal", []);
                        oDialogSelectItems.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    oDialogSelectItems.destroy();
                },
                afterOpen: function () {

                    //var url = "/odatabnv/odata2.svc/";
                    var url = "" + this.varTableURL + "/";
                    var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                    var filters = [];
                    var filter;
                    filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, factura.ID_FACTURA);
                    filters.push(filter);
                    filter = new sap.ui.model.Filter("POS_FACTURA", sap.ui.model.FilterOperator.EQ, factura.POS_FACTURA);
                    filters.push(filter);
                    //oModel.read("/T_FAC_POSs?$format=json", {
                    /*oModel.read("/" + this.varTableT_FAC_POS + "?$format=json", {
                        filters: filters,*/
                    $.ajax({
                        type: "GET",
                        url: this.varTableURL + "/" + this.varTableT_FAC_POS + "?$format=json&$filter=ID_FACTURA eq '" + factura.ID_FACTURA + "'",
                        success: function (response) {

                            var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                            var lenghtV = oModelJSON.getData().length;
                            myParam.setProperty("/clistItemsOrdenCompra", oModelJSON.getData());
                            var total = 0;
                            for (var i = 0; i < lenghtV; i++) {
                                total += parseFloat(oModelJSON.getData()[i].PRECIO_ING.toString().replace(',', ''), 10);
                            }
                            total = total.toFixed(2);
                            var subTotal = [];
                            var llaveSub = {};
                            llaveSub.total = total;
                            subTotal.push(llaveSub);
                            myParam.setProperty("/subTotal", subTotal);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            ///////////////////
                            // Obtener los datos del Item selecconados
                            var NewTableCab = [];
                            var NewContTableCab = {};
                            NewContTableCab.POS = this.factura1.POS_FACTURA;
                            NewContTableCab.COD = this.factura1.CODIGO;
                            NewContTableCab.MATERIAL = this.factura1.DESCRIPCION;
                            NewContTableCab.NETO = this.factura1.PRECIO_NETO;
                            NewContTableCab.TOTALSINUGV = total;
                            NewTableCab.push(NewContTableCab);
                            myParam.setProperty("/facturaSeleccionada", NewTableCab);
                        }.bind(this),
                        error: function (oError) {
                            myParam.setProperty("/clistItemsOrdenCompra", []);
                            myParam.setProperty("/subTotal", []);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0003)");

                        }.bind(this)
                    });

                }.bind(this)
            });

            oDialogSelectItems.open();
        },

        btnBuscarItem2: function (oEvent) {
            // Llamar modelo
            var myParam = this.getView().getModel("myParam");
            var factura = myParam.getProperty("/listItemFacturas/0");

            var varUsuario = myParam.getProperty("/usuarioLogin");
            var varRUC = myParam.getProperty("/usuarioRuc");

            // Obtener los datos del Item selecconados

            // Obtener el ID principal de lo seleccionado

            var oTableItem = new sap.ui.table.Table({
                visibleRowCount: 5,
                alternateRowColors: true,
                selectionMode: "None",
                width: "69.3rem",
                rows: "{/clistItemsOrdenCompra}",
                noData: [
                    new sap.m.Text({
                        text: "Sin vales de ingreso asignados."
                    })
                ]
            });
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Fecha Ingreso" }),
                template: new sap.m.Text({ text: "{FEC_VALE}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "20rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Material" }),
                template: new sap.ui.layout.VerticalLayout({
                    width: "100%",
                    content: [
                        new sap.m.Text({ text: "{DESCRIPCION}" }),
                        new sap.m.Text({ text: "{VALE_NUM}" })
                    ]
                })

            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "6rem", hAlign: "Center",
                label: new sap.m.Text({ text: "O.C." }),
                template: new sap.m.Text({ text: "{OC_NUMERO_ORDEN}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "5rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Posición" }),
                template: new sap.m.Text({ text: "{DE_POSICION}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Documento/H.E.S." }),
                template: new sap.m.Text({ text: "{VALE}" })
            }));

            oTableItem.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Guía remisión" }),
                template: new sap.m.Text({ text: "{GUIA_REMISION}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Cantidad" }),
                template: new sap.m.ObjectNumber({ number: "{CANTIDAD}" })
            }));
            oTableItem.addColumn(new sap.ui.table.Column({
                width: "9rem", hAlign: "Center",
                label: new sap.m.Text({ text: "Importe sin IGV" }),
                template: new sap.m.ObjectNumber({ number: "{PRECIO_ING}", unit: "{UND_MED}" })
            }));

            oTableItem.setModel(myParam);


            var oTableSubTotal = new sap.ui.table.Table({
                id: "idTableTotal",
                visibleRowCount: 1,
                alternateRowColors: true,
                selectionMode: "None",
                columnHeaderVisible: false,
                width: "69.3rem",
                rows: "{/subTotal}"
            });

            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "20rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "5rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "6rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "8rem", hAlign: "Left",
                template: new sap.m.Text({ text: "" })
            }));
            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Left",
                template: new sap.m.Label({ text: "Total", design: "Bold" })
            }));

            oTableSubTotal.addColumn(new sap.ui.table.Column({
                width: "7rem", hAlign: "Left",
                template: new sap.m.ObjectStatus({ text: "{total}", state: "Information" })
            }));
            oTableSubTotal.setModel(myParam);


            // var varPosicionFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaPosicion");
            // var varCodigoFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaCodigo");
            // var varDescripcionFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaDescripcion");
            // var varValortotalNetoFactura = oModel.getProperty(valObject + "/clistItemDetalleFacturaValortotalNetoXItem");

            var hbox = new sap.m.HBox({ justifyContent: "Center", width: "100%" });
            //hbox.addItem(oTable);
            var oDialogSelectItems = new sap.m.Dialog("idDialogSelectItems", {

                title: "Detalle de asignación",
                icon: "sap-icon://menu",
                contentWidth: "auto",
                resizable: true,
                draggable: true,
                type: "Message",
                content: [
                    hbox,
                    new sap.m.Toolbar({
                        width: "100%",
                        content: [
                            new sap.m.Label({
                                design: "Bold",
                                text: "Tabla de asignación por documento de ingreso"
                            }),
                            new sap.m.ToolbarSpacer({})
                        ]
                    }),

                    oTableItem,
                    oTableSubTotal
                ],
                endButton: new sap.m.Button({
                    text: 'Aceptar',
                    type: 'Transparent',
                    icon: 'sap-icon://accept',
                    press: function () {

                        myParam.setProperty("/clistItemsOrdenCompra", []);
                        myParam.setProperty("/subTotal", []);
                        oDialogSelectItems.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    oDialogSelectItems.destroy();
                },
                afterOpen: function () {

                    var oThis = this;
                    var oModel = oThis.getView().getModel("myParam");

                    // PARAMETRO SOLO PARA ADMIN
                    let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                    let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                    $.ajax({
                        type: "GET",
                        cache: false,
                        url: "/cpdb2/getIng.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&EST=X" + "&REF_DOC=" + factura.TIPO_DOC + "-" + factura.ID_FACTURA + o_param_tipo_de_usuario,
                        success: function (response) {
                            const data = JSON.parse(response).T_ING_DET;
                            console.log(data)

                            let o_vector = [];
                            let o_llave = {};
                            data.forEach(reg => {
                                o_llave = {};
                                o_llave.CANTIDAD = reg.CANT_ITEM;
                                o_llave.CODIGO = reg.COD_ITEM;
                                o_llave.DESCRIPCION = reg.DESC_ITEM;
                                o_llave.DE_DOC_MATERIAL = "";
                                o_llave.DE_HOJA_ENTRADA = "";
                                o_llave.DE_POSICION = reg.OC_ING_POS;
                                o_llave.DE_POS_DOC_MATERIAL = reg.POS_ING;
                                o_llave.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD)
                                o_llave.FEC_VALE = reg.FEC_ING;
                                o_llave.GUIA_REMISION = "";
                                o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                                o_llave.OC_NUMERO_ORDEN = reg.OC_ING;
                                o_llave.POS_FACTURA = "";
                                o_llave.PRECIO_ING = reg.IMP_ITEM;
                                o_llave.PRE_UNI = "";
                                o_llave.PRE_VENTA = "";
                                o_llave.UND_MED = reg.MON_ITEM;
                                o_llave.US_RUC = reg.NIF_EMP_USR;
                                o_llave.VALE = "";
                                o_llave.VALE_NUM = "";
                                o_vector.push(o_llave);
                            });
                            console.log(o_vector);
                            myParam.setProperty("/clistItemsOrdenCompra", o_vector);

                            var total = 0;
                            for (var i = 0; i < o_vector.length; i++) {
                                total += parseFloat(o_vector[i].PRECIO_ING.toString().replace(',', ''), 10);
                            }
                            total = total.toFixed(2);
                            var subTotal = [];
                            var llaveSub = {};
                            llaveSub.total = total;
                            subTotal.push(llaveSub);
                            myParam.setProperty("/subTotal", subTotal);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                        }.bind(this),
                        error: function (oError) {
                            console.log(oError);
                            myParam.setProperty("/clistItemsOrdenCompra", []);
                            myParam.setProperty("/subTotal", []);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0004)");
                        }.bind(this)
                    });

                    //var url = "/odatabnv/odata2.svc/";
                    /* var url = "" + this.varTableURL + "/";
                    var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                    var filters = [];
                    var filter;
                    filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, factura.ID_FACTURA);
                    filters.push(filter);
                    filter = new sap.ui.model.Filter("POS_FACTURA", sap.ui.model.FilterOperator.EQ, factura.POS_FACTURA);
                    filters.push(filter);
                    filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
                    filters.push(filter);
                    filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
                    filters.push(filter); */
                    //oModel.read("/T_FAC_POSs?$format=json", {
                    /*oModel.read("/" + this.varTableT_FAC_POS + "?$format=json", {
                        filters: filters,*/
                    /* $.ajax({
                        type: "GET",
                        url: this.varTableURL + "/" + this.varTableT_FAC_POS + "?$format=json&$filter=ID_FACTURA eq '" + factura.ID_FACTURA + "' and EM_RUC eq '" + varRUC + "' and US_RUC eq '" + varUsuario + "'",
                        success: function (response) {

                            var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                            var lenghtV = oModelJSON.getData().length;
                            myParam.setProperty("/clistItemsOrdenCompra", oModelJSON.getData());
                            var total = 0;
                            for (var i = 0; i < lenghtV; i++) {
                                total += parseFloat(oModelJSON.getData()[i].PRECIO_ING.toString().replace(',', ''), 10);
                            }
                            total = total.toFixed(2);
                            var subTotal = [];
                            var llaveSub = {};
                            llaveSub.total = total;
                            subTotal.push(llaveSub);
                            myParam.setProperty("/subTotal", subTotal);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            ///////////////////
                            // Obtener los datos del Item selecconados
                        }.bind(this),
                        error: function (oError) {
                            myParam.setProperty("/clistItemsOrdenCompra", []);
                            myParam.setProperty("/subTotal", []);
                            oTableItem.getBinding("rows").refresh(true);
                            oTableSubTotal.getBinding("rows").refresh(true);

                            MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0004)");

                        }.bind(this)
                    }); */

                }.bind(this)
            });

            oDialogSelectItems.open();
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
                    "pnm") || formato.includes("jp") || formato.includes("PNG") || formato.includes("PPM") || formato.includes("PGM") || formato.includes("PBM") || formato.includes(
                        "PNM") || formato.includes("JP")) {
                    return "sap-icon://picture";
                } else if (formato.includes("pdf") || formato.includes("PDF")) {
                    return "sap-icon://pdf-attachment";
                } else if (formato.includes("xls") || formato.includes("csv") || formato.includes("XLS") || formato.includes("CSV")) {
                    return "sap-icon://excel-attachment";
                } else if (formato.includes("xml") || formato.includes("XML")) {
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
            this.getView().byId("idErrores").setVisible(false);
            this.getView().byId("idEliminar").setVisible(false);
            this.getView().byId("idListMaster1").removeSelections(true);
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

        clicItemFactura: function (oEvent) {

            var oThis = this;
            this.getView().byId("detailF").setBusy(true);
            var oModel = oThis.getView().getModel("myParam");
            var itemSeleccionado = oEvent.getSource().getSelectedItem();
            var factura = itemSeleccionado.getBindingContext("myParam").getObject();

            if (factura.ESTADO === "O") { //MM-AJUSTES-20250917
                var dialog = new sap.m.Dialog({
                    title: "OBSERVACIÓN",
                    type: "Message",
                    state: "Error",
                    icon: "sap-icon://add-document",
                    content: new sap.m.Text({
                        text: factura?.ERP_DESC_OBS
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
            }

            var oModel2 = oThis.getView().getModel("myParam");
            var varUsuario = oModel2.getProperty("/usuarioLogin");
            var varRUC = oModel2.getProperty("/usuarioRuc");
            oModel.setProperty("/listConsultaResumenFactura", factura);
            if (factura.TIPO_CARGA !== "" && factura.TIPO_CARGA !== null && factura.TIPO_CARGA !== undefined) {
                if (factura.TIPO_CARGA === "M") {
                    this.getView().byId("idDetalleItem").setVisible(false);
                } else {
                    this.getView().byId("idDetalleItem").setVisible(false);
                }

            } else {
                this.getView().byId("idDetalleItem").setVisible(false);
            }

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);

            //Total sin IGV
            var calculo = parseFloat(factura.TOTAL_IMP) - parseFloat(factura.TOTAL_IGV);
            calculo = calculo.toFixed(2);
            this.getView().byId("idTotalSinIgv").setText(calculo);

            // Mostrar JSON
            var filters = [];
            var filter;
            filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, factura.ID_FACTURA);
            filters.push(filter);
            filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
            filters.push(filter);
            filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
            filters.push(filter);

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            $.ajax({
                type: "GET",
                cache: false,
                url: "/cpdb2/getRegDet.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&DOC=" + factura.ID_DOC + o_param_tipo_de_usuario,
                success: function (response) {
                    const data_cab = JSON.parse(response).T_DOC;
                    const data_det = JSON.parse(response).T_DOC_DET;
                    console.log(data_cab)
                    console.log(data_det)

                    let o_vector = [];
                    let o_llave = {};
                    data_det.forEach(reg => {
                        o_llave = {};
                        o_llave.CANTIDAD = reg.CANTIDAD;
                        o_llave.CODIGO = reg.COD_ITEM,
                            o_llave.DESCRIPCION = reg.DESC_ITEM;
                        o_llave.EM_RUC = data_cab[0].NIF_EM;
                        o_llave.ID_FACTURA = data_cab[0].REF_DOC.substring(3, data_cab[0].REF_DOC.length);
                        o_llave.POS_FACTURA = reg.POS_DOC;
                        o_llave.PRECIO_NETO = reg.VV_ITEM;
                        o_llave.PRE_UNI = reg.PU_ITEM;
                        o_llave.PRE_VENTA = reg.VV_ITEM_INCTAX;
                        o_llave.UND_MED = reg.UND_MED;
                        o_llave.US_RUC = data_cab[0].NIF_EMP_USR;
                        o_llave.TIPO_DOC = data_cab[0].TIPO_DOC;
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    oModel.setProperty("/listItemFacturas", o_vector);
                    oModel.setProperty("/listItemFacturasLenght", o_vector.length);
                    this.getView().byId("idTableItemFacturas").getBinding("rows").refresh(true);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                    oModel.setProperty("/listItemFacturas", []);
                    oModel.setProperty("/listItemFacturasLenght", 0);
                    this.getView().byId("idTableItemFacturas").getBinding("rows").refresh(true);

                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0005)");
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                cache: false,
                url: "/cpdb2/getIng.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&EST=X" + "&REF_DOC=" + factura.TIPO_DOC + "-" + factura.ID_FACTURA + o_param_tipo_de_usuario,
                success: function (response) {
                    const data = JSON.parse(response).T_ING_DET;
                    console.log(data)

                    let o_vector = [];
                    let o_llave = {};
                    data.forEach(reg => {
                        o_llave = {};
                        o_llave.CANTIDAD = reg.CANT_ITEM;
                        o_llave.CODIGO = reg.COD_ITEM;
                        o_llave.DESCRIPCION = reg.DESC_ITEM;
                        o_llave.DE_DOC_MATERIAL = "";
                        o_llave.DE_HOJA_ENTRADA = "";
                        o_llave.DE_POSICION = reg.OC_ING_POS;
                        o_llave.DE_POS_DOC_MATERIAL = reg.POS_ING;
                        o_llave.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD)
                        o_llave.FEC_VALE = reg.FEC_ING;
                        o_llave.GUIA_REMISION = "";
                        o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                        o_llave.OC_NUMERO_ORDEN = reg.OC_ING;
                        o_llave.POS_FACTURA = "";
                        o_llave.PRECIO_ING = reg.IMP_ITEM;
                        o_llave.PRE_UNI = "";
                        o_llave.PRE_VENTA = "";
                        o_llave.UND_MED = reg.MON_ITEM;
                        o_llave.US_RUC = reg.NIF_EMP_USR;
                        o_llave.VALE = "";
                        o_llave.VALE_NUM = "";
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);
                    oModel.setProperty("/listItemFacturaPosicion", o_vector);

                }.bind(this),
                error: function (oError) {
                    console.log(oError);
                    oModel.setProperty("/listItemFacturaPosicion", []);
                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0006)");
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                cache: false,
                url: "/cpdb2/getIngAdj.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&Nif=" + varUsuario + "&Doc=" + factura.TIPO_DOC + "-" + factura.ID_FACTURA + o_param_tipo_de_usuario,
                success: function (response) {
                    const data = JSON.parse(response).T_ADJ;
                    console.log(data)

                    let o_vector = [];
                    let o_llave = {};
                    data.forEach(reg => {
                        o_llave = {};
                        o_llave.EM_RUC = oModel.getProperty("/usuarioSociedad");
                        o_llave.FECHA_ADJ = "";
                        o_llave.FECHA_DOC = "";
                        o_llave.FORMATO = reg.DESC_ADJ.split('.').pop();
                        o_llave.HORA_ADJ = "";
                        o_llave.HORA_DOC = "";
                        o_llave.ID_FACTURA = reg.ID_DOC_ADJ.substring(3, reg.ID_DOC_ADJ.length);
                        o_llave.NOMBRE_DOC = reg.DESC_ADJ;
                        o_llave.POS_DOCUMENTO = reg.ID_ADJ;
                        o_llave.TAMANO = "";
                        o_llave.USUARIO = "";
                        o_llave.US_RUC = reg.NIF_EMP_USR;
                        o_llave.B64_ADJ = reg.B64_ADJ;
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    var lenghtV = o_vector.length;
                    if (lenghtV === 0) {
                        this.getView().byId("idLayoutDoc").setVisible(false);
                        this.getView().byId("idToolbarNotFound").setVisible(true);
                    } else {
                        this.getView().byId("idLayoutDoc").setVisible(true);
                        this.getView().byId("idToolbarNotFound").setVisible(false);
                    }
                    oModel.setProperty("/listDocAdjuntarFac", o_vector);
                    oModel.setProperty("/listDocAdjuntarFacLenght", lenghtV);
                    this.getView().byId("detailF").setBusy(false);
                    this.getView().byId("idListDocumentos").getBinding("items").refresh(true);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                    oModel.setProperty("/listDocAdjuntarFac", []);
                    oModel.setProperty("/listDocAdjuntarFacLenght", 0);
                    this.getView().byId("detailF").setBusy(false);
                    this.getView().byId("idListDocumentos").getBinding("items").refresh(true);

                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0007)");
                }.bind(this)
            });

            this.getView().byId("idErrores").setVisible(false);
            this.getView().byId("idEliminar").setVisible(true);
            this.getView().byId("ohFac").setVisible(true);
            this.getView().byId("idTabBarFac").setVisible(true);

            ///////////////////////////////////////////////
            var varEvaluarFecRegistro = factura.ESTADO;
            if (varEvaluarFecRegistro === "E") {
                this.funDialogFechaDeRegistro();
            } else if (varEvaluarFecRegistro === "A") {
                this.funDialogFechaDeRegistroDELETE();
            }
        },

        funDialogFechaDeRegistro: function () {

            var dialog2 = new sap.m.Dialog({
                title: 'Mensaje de Error',
                type: 'Message',
                state: 'Error',
                icon: "sap-icon://attachment",
                content: new sap.m.Text({
                    text: "La factura no fue cargada correctamente, por favor eliminar y volverla a cargar."
                }),
                beginButton: new sap.m.Button({
                    text: 'Aceptar',
                    icon: "sap-icon://accept",
                    type: "Reject",
                    press: function () {
                        dialog2.close();
                    }
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        funDialogFechaDeRegistroDELETE: function () {

            var dialog2 = new sap.m.Dialog({
                title: 'Mensaje de Error',
                type: 'Message',
                state: 'Error',
                icon: "sap-icon://attachment",
                content: new sap.m.Text({
                    text: "La factura no fue eliminada correctamente, por favor eliminar y volverla a cargar."
                }),
                beginButton: new sap.m.Button({
                    text: 'Aceptar',
                    icon: "sap-icon://accept",
                    type: "Reject",
                    press: function () {
                        dialog2.close();
                    }
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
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

        inicioListaFacturas: function () {

            this.getView().byId("master1").setBusy(true);

            //var url = "/odatabnv/odata2.svc/";
            var url = "" + this.varTableURL + "/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            var matrix = [];
            var sorters = [];
            var factura = {};
            var sorter;
            var oThis = this;
            var oModel2 = oThis.getView().getModel("myParam");
            var varUsuario = oModel2.getProperty("/usuarioLogin");
            var varRUC = oModel2.getProperty("/usuarioRuc");
            var filterOrdenCompra = [];
            var filter;
            filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
            filterOrdenCompra.push(filter);
            filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
            filterOrdenCompra.push(filter);
            sorter = new sap.ui.model.Sorter("FC_FEC_REGISTRO", true);
            sorters.push(sorter);
            // Mostrar JSON
            //oModel.read("/T_FACs?$format=json", {
            /*oModel.read("/" + this.varTableT_FAC + "?$format=json", {
                filters: filterOrdenCompra,*/

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel2.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel2.getProperty("/usuarioLoginID") : "";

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
                        o_llave.ERP_DESC_OBS = reg.ERP_DESC_OBS; //MM-AJUSTES-20250917
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    oModel2.setProperty("/listFactura", o_vector);
                    this.getView().byId("idTituloOrden").setText("Facturas (" + o_vector.length + ")");
                    //oThis.getView().byId("idListMaster2").getBinding("items").refresh(true);
                    this.getView().byId("master1").setBusy(false);
                }.bind(this),
                error: function (oError) {
                    oModel2.setProperty("/listFactura", []);
                    this.getView().byId("idTituloOrden").setText("Facturas (0)");
                    this.getView().byId("master1").setBusy(false);
                    MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (001)");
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
                    url: this.varTableURL + "/" + this.varTableT_FAC + "?$format=json&$skiptoken=" + this.oGlobalIteracion0 + "&$filter=US_RUC eq '" + varUsuario + "' and EM_RUC eq '" + varRUC + "'",
                    //sorters: sorters,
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

                            for (var i = 0; i < lenghtV; i++) {
                                factura = {};
                                factura.EM_RUC = oModelJSON.getData()[i].EM_RUC;
                                factura.US_RUC = oModelJSON.getData()[i].US_RUC;
                                factura.ID_FACTURA = oModelJSON.getData()[i].ID_FACTURA;
                                factura.UBL = oModelJSON.getData()[i].UBL;
                                factura.FC_FEC_EMISION = oModelJSON.getData()[i].FC_FEC_EMISION;
                                factura.NOM_DEM_RAZ = oModelJSON.getData()[i].NOM_DEM_RAZ;
                                factura.NOM_COMERCIAL = oModelJSON.getData()[i].NOM_COMERCIAL;
                                factura.TIPO_DOC = oModelJSON.getData()[i].TIPO_DOC;
                                factura.RUC_ADQ = oModelJSON.getData()[i].RUC_ADQ;
                                factura.NOM_DEM_RAZ_ADQ = oModelJSON.getData()[i].NOM_DEM_RAZ_ADQ;
                                factura.MONEDA = oModelJSON.getData()[i].MONEDA;
                                factura.TASA_IGV = oModelJSON.getData()[i].TASA_IGV;
                                factura.TOTAL_DESC = oModelJSON.getData()[i].TOTAL_DESC;
                                factura.TOTAL_IGV = oModelJSON.getData()[i].TOTAL_IGV;
                                factura.TOTAL_IMP = oModelJSON.getData()[i].TOTAL_IMP;
                                factura.TIPO_CARGA = oModelJSON.getData()[i].TIPO_CARGA;
                                factura.FC_FEC_REGISTRO = oModelJSON.getData()[i].FC_FEC_REGISTRO;
                                factura.FC_HORA_REGISTRO = oModelJSON.getData()[i].FC_HORA_REGISTRO;
                                factura.FC_USER_REGISTRO = oModelJSON.getData()[i].FC_USER_REGISTRO;
                                factura.FEC_JOB = oModelJSON.getData()[i].FEC_JOB;
                                factura.ESTADO = oModelJSON.getData()[i].ESTADO;
                                factura.FEC_VENCIMIENTO = oModelJSON.getData()[i].FEC_VENCIMIENTO;
                                factura.FEC_PAGO = oModelJSON.getData()[i].FEC_PAGO;
                                matrix.push(factura);
                            }

                            oModel2.setProperty("/listFactura", matrix);
                            this.getView().byId("idTituloOrden").setText("Facturas (" + lenghtV + ")");
                            //oThis.getView().byId("idListMaster2").getBinding("items").refresh(true);
                            this.getView().byId("master1").setBusy(false);
                        }
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.oGlobalStop10 = "N";
                        oModel2.setProperty("/listFactura", []);
                        this.getView().byId("idTituloOrden").setText("Facturas (0)");
                        this.getView().byId("master1").setBusy(false);

                        MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (0008)");

                    }.bind(this)
                });
            } */
        },
        formatTipoCarga: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                if (est === "N") {
                    return "Consignación";
                } else if (est === "C") {
                    return "Contratista";
                } else if (est === "V") {
                    return "Nota de crédito";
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
                return "Sin Asignar";
            }
        },
        formatTipoEStado: function (est) {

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
                } else if (est === "A") {//GM26102021
                    return "Por anular";
                }
            } else {
                return "Sin Asignar";
            }
        },
        formatTipoEStadoColor: function (est) {

            if (est !== "" && est !== null && est !== undefined) {
                if (est === "P") {
                    return "Information";
                } else if (est === "C") {
                    return "Information";
                } else if (est === "E") {
                    return "Error";
                } else if (est === "O") {
                    return "Error";
                }
            } else {
                return "Information";
            }
        },
        formatTipoCargaVisible: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                return true;
            } else {
                return false;
            }
        },
        btnErrores: function () {

            var oThis = this;
            var oView = oThis.getView();
            var oModel = oView.getModel("myParam");
            var myParam = this.getView().getModel("myParam");

            var oMessageTemplate = new sap.m.MessageItem({
                type: "{myParam>clistErroresTipo}",
                title: "{myParam>clistErroresTitulo}",
                //subtitle: "{path: 'myParam>clistErroresSubTitulo',formatter: '.formatText'}",
                subtitle: "{myParam>clistErroresSubTitulo}"
            });

            var oMessageView = new sap.m.MessageView({
                showDetailsPageHeader: false,
                items: {
                    path: "myParam>/listErrores",
                    template: oMessageTemplate
                }
            });

            //oMessageView.setModel(oModel);
            var dialogError = new sap.m.Dialog({
                title: "Lista de mensajes",
                resizable: true,
                draggable: true,
                content: oMessageView,
                state: 'Information',
                icon: "sap-icon://batch-payments",
                beginButton: new sap.m.Button({
                    press: function () {
                        dialogError.close();
                    }.bind(this),
                    text: "Cerrar"
                }),
                afterClose: function () {
                    dialogError.destroy();
                },
                contentHeight: "200px",
                contentWidth: "670px",
                verticalScrolling: false
            });

            dialogError.open();

            oMessageView.setModel(myParam, "myParam");
        },
        obtenerErrorOdata: function (response, titulo2, mensaje2) {
            var model = this.getView().getModel("myParam");
            var listErrores = model.getProperty("/listErrores");
            var llaveError = {};
            try {
                var responseText = response.responseText;
                var parser = new DOMParser();
                var xmlDoc = parser.parseFromString(responseText, "text/xml");
                var message = xmlDoc.getElementsByTagName("error")[0].textContent;
                llaveError = {};
                llaveError.clistErroresTitulo = "(" + response.statusCode + ") " + response.statusText;
                llaveError.clistErroresSubTitulo = message;
                llaveError.clistErroresTipo = "Error";
                listErrores.push(llaveError);

            } catch (err) {
                llaveError = {};
                llaveError.clistErroresTitulo = titulo2;
                llaveError.clistErroresSubTitulo = mensaje2;
                llaveError.clistErroresTipo = "Error";
                listErrores.push(llaveError);
            }
            model.setProperty("/listErrores", listErrores);
        },
        obtenerExitoOdata: function (titulo, mensaje) {
            var model = this.getView().getModel("myParam");
            var listErrores = model.getProperty("/listErrores");
            var llaveExito = {};

            llaveExito.clistErroresTitulo = titulo;
            llaveExito.clistErroresSubTitulo = mensaje;
            llaveExito.clistErroresTipo = "Success";
            listErrores.push(llaveExito);
            model.setProperty("/listErrores", listErrores);
        },

        ressEliminarFacturaVerificar: function () {

            var oThis = this;
            var oView = oThis.getView();
            var oModel = oView.getModel("myParam");

            var varFechaJob = oModel.getProperty("/listConsultaResumenFactura/FEC_JOB");
            var varEstado = oModel.getProperty("/listConsultaResumenFactura/ESTADO");
            var varID = oModel.getProperty("/listConsultaResumenFactura/ID_DOC");
            console.log(varFechaJob, varEstado);

            if ((varFechaJob === "" && varEstado === "P") || varEstado === "O" || varEstado === "P" || varEstado === "A" || varEstado === "E") { //varFechaJob !== "" || varEstado !== "P" o sino  || varEstado === "R"
                var objeto = this.getView().byId("ohFac").getBindingContext("myParam").getObject();
                var dialogMensaje = new sap.m.Dialog({
                    draggable: true,
                    resizable: true,
                    contentWidth: "370px",
                    title: "Mensaje de confirmación",
                    content: [
                        new sap.m.Label({
                            text: "¿Está seguro de eliminar la factura " + objeto.ID_FACTURA + "?",
                            wrapping: true,
                            design: "Bold",
                            width: "100%"
                        }),
                        new sap.m.Label({
                            text: "El detalle, las posiciones y los documentos de la factura " + objeto.ID_FACTURA + " serán tambien borrados.",
                            wrapping: true,
                            width: "100%"
                        })
                    ],
                    state: "Error",
                    type: "Message",
                    beginButton: new sap.m.Button({
                        press: function () {
                            dialogMensaje.close();
                            //this.ressEliminarFactura();
                            this.ressEliminarFactura3(varID);
                        }.bind(this),
                        text: "Aceptar"
                    }),
                    endButton: new sap.m.Button({
                        press: function () {
                            dialogMensaje.close();
                        }.bind(this),
                        text: "Cancelar"
                    }),
                    afterClose: function () {
                        dialogMensaje.destroy();
                    },

                    verticalScrolling: false
                });
                dialogMensaje.open();
            } else {
                var dialog2 = new sap.m.Dialog({
                    title: 'Alerta',
                    type: 'Message',
                    state: 'Warning',
                    icon: "sap-icon://batch-payments",
                    content: new sap.m.Text({
                        text: "La Factura ya tiene tratamiento y no se puede eliminar"
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Transparent",
                        press: function () {
                            dialog2.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialog2.destroy();
                    }
                });
                dialog2.open();
            }

        },
        _getDatadocsust: function (varTableDocumentConsultar, Nombre) {
            var oConsultaHistorica = [],
                oData = {};
            $.ajax(varTableDocumentConsultar + Nombre, {
                type: "GET",
                async: false,
                success: function (response) {
                    response = response.toString();
                    response = response.split("<t1>");
                    response = response[1];
                    response = response.split("</t1>");
                    response = response[0];
                    var vectorReg = response.split("|");
                    var oJSON = vectorReg
                    console.log(oJSON);
                    var oModel = new JSONModel({
                        consultaHistorica: oJSON
                    });

                    oConsultaHistorica = {
                        response: vectorReg
                    };
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    oConsultaHistorica = false;
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log(XMLHttpRequest);
                }
            });
            return oConsultaHistorica;
        },
        _DeleteDatarepo: function (Nombre, data) {
            var oHeaders = { 'X-CSRF-Token': this.token };
            var oConsultaHistorica = [],
                oData = {};

            var data2 = { //MM-AJUSTES-20250603
                "METHOD": "D",
                "DESC_ADJ": Nombre
            };

            // PARAMETRO SOLO PARA ADMIN
            var oModel = this.getView().getModel("myParam");
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            $.ajax('/dms/getAdj.php' + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                async: false,
                method: 'POST',
                headers: oHeaders,
                data: data2 ? JSON.stringify(data2) : undefined,
                cache: false,
                success: function (response) {
                    response = response.toString();
                    console.log(response);
                    var oJSON = "V";
                    console.log(oJSON);

                    oConsultaHistorica = "V";
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    oConsultaHistorica = "E";
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log(XMLHttpRequest);
                }
            });
            return oConsultaHistorica;
        },
        _DeleteDataTDOC: function (documento) {
            var url = "" + this.varTableURL + "/";
            var oModelOData = new sap.ui.model.odata.v2.ODataModel(url, true);
            var oConsultaHistorica = [],
                oData = {};
            oModelOData.remove(documento, {
                async: false,
                success: function (response) {
                    response = response.toString();
                    console.log(response);
                    var oJSON = "V";
                    console.log(oJSON);

                    oConsultaHistorica = "V";
                }.bind(this),
                error: function (XMLHttpRequest, textStatus, errorThrown) {
                    oConsultaHistorica = "E";
                    console.log("Status: " + textStatus);
                    console.log("Error: " + errorThrown);
                    console.log(XMLHttpRequest);
                }
            });
            return oConsultaHistorica;
        },

        ressEliminarFactura3: function (varID) {

            var oThis = this;
            var oView = oThis.getView();
            var oModel = oView.getModel("myParam");
            var objeto = this.getView().byId("ohFac").getBindingContext("myParam").getObject();
            this.varObjeto1 = objeto;

            this.getView().setBusy(true);

            let oEnvOdata = {
                "METHOD": "D",
                "ID_DOC": varID
            }

            // PARAMETRO SOLO PARA ADMIN
            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

            var oHeaders = { 'X-CSRF-Token': this.token };
            new Promise((resolve, reject) => {
                $.ajax('/dms/postReg.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                    async: false,
                    method: 'POST',
                    headers: oHeaders,
                    data: oEnvOdata ? JSON.stringify(oEnvOdata) : undefined,
                    cache: false,
                    success: function (response) {
                        console.log("AJAX SUCCESS");
                        var dialogA = new sap.m.Dialog({
                            title: 'Éxito',
                            type: 'Message',
                            state: 'Success',
                            icon: "sap-icon://accept",
                            content: new sap.m.Text({
                                text: "Se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' ."
                            }),
                            beginButton: new sap.m.Button({
                                text: 'Aceptar',
                                icon: "sap-icon://accept",
                                type: "Accept",
                                press: function () {
                                    dialogA.close();
                                }.bind(this)
                            }),
                            afterClose: function () {
                                dialogA.destroy();
                            }
                        });
                        dialogA.open();

                        this.getView().setBusy(false);
                        this.getView().byId("idListMaster1").removeSelections(true);
                        var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
                        oProductDetail1PanelCabecera.setVisible(false);
                        this.getView().byId("idEliminar").setVisible(false);
                        var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
                        oProductDetail1PanelIconBar.setVisible(false);
                        this.inicioListaFacturas();
                    }.bind(this),
                    error: function (data) {
                        console.log("AJAX ERROR");
                        var dialogA = new sap.m.Dialog({
                            title: 'Error',
                            type: 'Message',
                            state: 'Error',
                            icon: "sap-icon://error",
                            content: new sap.m.Text({
                                text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + ""
                            }),
                            beginButton: new sap.m.Button({
                                text: 'Aceptar',
                                icon: "sap-icon://accept",
                                type: "Accept",
                                press: function () {
                                    dialogA.close();
                                }.bind(this)
                            }),
                            afterClose: function () {
                                dialogA.destroy();
                            }
                        });
                        dialogA.open();

                        this.getView().setBusy(false);
                        this.getView().byId("idListMaster1").removeSelections(true);
                        var oProductDetail1PanelCabecera = this.getView().byId("ohFac");
                        oProductDetail1PanelCabecera.setVisible(false);
                        this.getView().byId("idEliminar").setVisible(false);
                        var oProductDetail1PanelIconBar = this.getView().byId("idTabBarFac");
                        oProductDetail1PanelIconBar.setVisible(false);
                        this.inicioListaFacturas();
                    }.bind(this)
                });
            });
        },



        funValidarConteoDeRegistros: function () {
            if (this.varEstado0 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR al leer REPOSITORIO."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }
            if (this.varEstado1 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: T_DOC."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }

            if (this.varEstado2 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: Document Service."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }

            if (this.varEstado3 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: T_FAC_DET."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }

            if (this.varEstado4 === "E") {
                var dialogA = new sap.m.Dialog({
                    title: 'Error',
                    type: 'Message',
                    state: 'Error',
                    icon: "sap-icon://error",
                    content: new sap.m.Text({
                        text: "No se eliminó con éxito la factura '" + this.varObjeto1.ID_FACTURA + "' - ERROR: T_FAC_POS."
                    }),
                    beginButton: new sap.m.Button({
                        text: 'Aceptar',
                        icon: "sap-icon://accept",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }.bind(this)
                    }),
                    afterClose: function () {
                        dialogA.destroy();
                    }
                });
                dialogA.open();
            }
        },

        dialogAdjuntarDocumento: function () {
            var dialogB = new sap.m.Dialog({
                icon: "sap-icon://database",
                title: "Adjuntar documento",
                type: "Message",
                state: "Success",
                contentWidth: "700px",
                content: [new FileUploader({
                    id: "filterId",
                    width: "100%",
                    sameFilenameAllowed: false,
                    placeholder: "Ingrese documento ...",
                    style: "Transparent",
                    buttonText: "Navegar",
                    icon: "sap-icon://laptop"
                })],
                beginButton: new sap.m.Button({
                    text: "Guardar",
                    icon: "sap-icon://save",
                    type: "Accept",
                    press: function () { }
                }),
                endButton: new sap.m.Button({
                    text: "Cerrar",
                    icon: "sap-icon://decline",
                    type: "Reject",
                    press: function () {
                        dialogB.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialogB.destroy();
                }
            });
            dialogB.open();
        },

        btnDescargarPDF: function () {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var varTblItemFacturas = oModel.getProperty("/listConsultaResumenFactura");

            var fullHtml = "";
            var header = this.getHeaderForm(varTblItemFacturas);
            fullHtml += header;

            var configuracion_ventana = "menubar=yes,location=yes,resizable=yes,scrollbars=yes,status=yes";
            var wind = window.open("", "prntExample", configuracion_ventana);
            wind.document.write(fullHtml);
            setTimeout(function () {
                wind.print();
                wind.close();
            }, 1000);
        },

        getHeaderForm: function (modelData) {

            var calculo = parseFloat(modelData.TOTAL_IMP) - parseFloat(modelData.TOTAL_IGV);
            calculo = calculo.toFixed(2);

            return "<hr/><div>" +
                "<H1>Factura              : " + modelData.ID_FACTURA + "</H1>" +
                "<p><H3>" + modelData.NOM_DEM_RAZ_ADQ + "</H3></p>" +
                "<p><H2>" + modelData.NOM_COMERCIAL + "</H2></p>" +
                "<div style=float:left>" +
                "<p><b>RUC Proveedor          : </b>" + modelData.US_RUC + "</p>" +
                "<p><b>Versión UBL            : </b>" + modelData.UBL + "</p>" + //CO_FACTURA
                "<p><b>Estado                 : </b>" + this.formatTipoEStado(modelData.ESTADO) + "</p>" +
                "<p><b>Fecha de pre registro  : </b>" + modelData.FC_FEC_REGISTRO + "</p>" +
                "<p><b>Hora de pre registro   : </b>" + modelData.FC_HORA_REGISTRO + "</p>" +
                "</div><div style=float:right>" +
                "<p><b>RUC Empresa            : </b>" + modelData.EM_RUC + "</p>" +
                "<p><b>Carga                  : </b>" + this.formatTipoCarga(modelData.TIPO_CARGA) + "</p>" +
                "<p><b>Total IGV              : </b>" + modelData.TOTAL_IGV + " " + modelData.MONEDA + "</p>" +
                "<p><b>Total Importe sin IGV  : </b>" + calculo + " " + modelData.MONEDA + "</p>" +
                "<p><b>Total Importe con IGV  : </b>" + modelData.TOTAL_IMP + " " + modelData.MONEDA + "</p>" +
                "</div></div>";
        },
        onPress_logout: function () { window.location.replace('./logout'); },
    });
});