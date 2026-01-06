sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/BusyIndicator",
    'sap/ui/model/Sorter',
    "sap/ui/core/Fragment",
], (Controller, BusyIndicator, Sorter, Fragment) => {
    "use strict";

    return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Monitor", {
        onInit() {
            this.getRouter().getRoute("Vista_Monitor").attachMatched(this._onRouteMatched, this);
            this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
            this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");
        },
        getRouter: function () { return sap.ui.core.UIComponent.getRouterFor(this); },
        _onRouteMatched: async function () {
            console.log("Controller _onRouteMatched");
            //this.f_buscar_correo_electronico();           
            //this.limpiarTodo();

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            this.getView().byId("idTextoSociedad").setText(oModel.getProperty("/textoSociedadVistas"));
            this.getView().byId("productInput").setText(oModel.getProperty("/textoProveedorVistas"));
            this.getView().byId("productInputEstan").setText(oModel.getProperty("/textoProveedorVistas"));
            console.log(oModel.getProperty("/listTipoDeUsuario"))
            console.log(oModel.getProperty("/listTipoDeUsuarioID"))
            console.log(oModel.getProperty("/usuarioLoginID"));
            this.met_detracciones();

        },
        onAfterRendering: function () {
            console.log('afterrendering llama routematched');
            var oModel = this.getView().getModel("myParam");
            this.met_detracciones();
            this.token = oModel.getProperty("/token");
            console.log("this.token");
            console.log(this.token);
            //solo el main, llama en el afterrendering a los maestros
            console.log("onAfterRendering");
            //this.limpiarTodo();

            oModel.setProperty("/usuarioLogin", oModel.getProperty("/listUsuario"));
            console.log(oModel.getProperty("/usuarioLogin"));
            this.metAdaptarFiltrosInicio()

        },

        met_detracciones: function () {

            var oModel = this.getView().getModel("myParam");

            $.ajax({
                type: "GET",
                url: "/cpdb2/getAdminData.php?SOC=" + oModel.getProperty("/usuarioSociedad"),
                success: function (response) {
                    const data = JSON.parse(response).T_RET_ITEM;
                    console.log(data);

                    let o_vector = [
                        { "NUMTP": "NA", "CHAR1": "", "CHAR2": "", "FLAG1": "", "FLAG2": "", "NTBEZ": "No Aplica", "PRIORIDAD": "1" },
                    ];
                    let o_llave = {};
                    data.forEach(reg => {
                        if (reg.SOCIEDAD === oModel.getProperty("/usuarioSociedad")) {
                            o_llave = {};
                            o_llave.NUMTP = reg.ID_RET_ER;
                            o_llave.CHAR1 = "";
                            o_llave.CHAR2 = "";
                            o_llave.FLAG1 = "";
                            o_llave.FLAG2 = "";
                            o_llave.NTBEZ = reg.DESC_IND_RET;
                            o_llave.PRIORIDAD = "1";
                            o_vector.push(o_llave);
                        }
                    });
                    console.log(o_vector);

                    oModel.setProperty("/tblDetraccion", o_vector);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });
        },

        limpiarTodo: function () {
            this.getView().byId("picker_Pedido33").setValue("");
            this.getView().byId("picker_Pedido334").setValue("");
            this.getView().byId("picker_Pedido44").setValue("");
            this.getView().byId("picker_Pedido445").setValue("");
            this.getView().byId("idIdFactura").setValue("");
            this.getView().byId("idRucProveedor").setValue("");
            this.getView().getModel("myParam").setProperty("/listResFacMon", []);

        },
        onPressBuscar: function () {
            this.getDataResFacReg3();

        },
        pressVolver: function () {
            this.limpiarTodo();
            this.getRouter().navTo("Vista_Menu_Principal");


        },
        f_buscar_pfactura: function () {
            this.getRouter().navTo("Vista_Doc_Detail");
        },
        f_buscar_documentosrel: function () {
            this.getRouter().navTo("Vista_Doc_Relat");
        },
        f_buscar_documentoslog: function () {
            this.getRouter().navTo("Vista_Log");
        },
        f_vis_ace: function (evt) {
            var oModelMyParam = this.getView().getModel("myParam");

            var items = this.getView().byId("idTableMonitor").getSelectedItems();

            /* Selects Tabla */
            var oTable = this.byId("idTableMonitor");
            var aSelectedItems = oTable.getSelectedItems();

            if (aSelectedItems.length === 0) {
                sap.m.MessageToast.show("No hay filas seleccionadas");
                return;
            }

            if (aSelectedItems.length > 1) {
                sap.m.MessageToast.show("No debe seleccionar más de una fila");
                return;
            }

            var that = this;

            aSelectedItems.forEach(function (oItem) {

                var oDatePicker1 = oItem.findAggregatedObjects(true, function (c) {
                    return c.getId().includes("dpFecJob");
                });

                var oDatePicker2 = oItem.findAggregatedObjects(true, function (c) {
                    return c.getId().includes("dpFecCon");
                });

                that.oFecJob = oDatePicker1[0]._lastValue;
                that.oFecCon = oDatePicker2[0]._lastValue;

                console.log("Fecha seleccionada oFecJob: ", that.oFecJob);
                console.log("Fecha seleccionada oFecCon: ", that.oFecCon);
            }.bind(this));
            /* Selects Tabla */

            if (items.length == 1) {
                var objeto = items[0].getBindingContext("myParam").getObject();
                if (objeto.ESTADO == "P") {
                    var dialogMensaje = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "400px",
                        icon: "sap-icon://unpaid-leave",
                        title: "Pre-registrar ",
                        content: [
                            new sap.m.Label({
                                text: "¿Seguro que desea realizar el registro ",
                                width: "100%"
                            })

                        ],
                        state: "Success",
                        type: "Message",
                        beginButton: new sap.m.Button({
                            press: function () {
                                var oModel = this.getView().getModel("myParam");

                                var items = this.getView().byId("idTableMonitor").getSelectedItems();
                                var objeto = items[0].getBindingContext("myParam").getObject();
                                var num = objeto.US_RUC.toString();
                                var referencia = objeto.REFERENCIA;
                                var llave = objeto;
                                new Promise((resolve, reject) => {

                                    let oEnvOdata = {
                                        "METHOD": "PR",
                                        "NIF_EMP_USR": objeto.US_RUC,
                                        "REF_DOC": objeto.REFERENCIA,
                                        "T_DOC": {
                                            "ID_RET_ER": objeto.ID_RET_ER,
                                            "ERP_FEC_BASE": this.oFecJob,
                                            "ERP_FEC_CONT": this.oFecCon,
                                            "CAT_TAX1": objeto.CAT_TAX1
                                        },
                                        "T_DOC_DET": []
                                    }
                                    var oHeaders = { 'X-CSRF-Token': this.token };
                                    $.ajax('/cpdb2/postRegSAP.php?SOC=' + oModel.getProperty("/usuarioSociedad"), { //MM-AJUSTES-20250603
                                        async: false,
                                        method: 'POST',
                                        headers: oHeaders,
                                        data: oEnvOdata ? JSON.stringify(oEnvOdata) : undefined,
                                        cache: false,
                                        success: function (response) {
                                            console.log("AJAX SUCCESS");


                                            var dialog = new sap.m.Dialog({
                                                title: "Mensaje de Exito",
                                                type: "Message",
                                                state: "Success",
                                                icon: "sap-icon://accept",
                                                content: new sap.m.Text({
                                                    text: "Se registró correctamente."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "Aceptar",
                                                    press: function () {
                                                        this.getDataResFacReg3();
                                                        dialogMensaje.close();

                                                        dialog.close();
                                                    }.bind(this)
                                                }),
                                                afterClose: function () {
                                                    dialog.destroy();
                                                }
                                            });
                                            dialog.open();
                                        }.bind(this),
                                        error: function (data) {
                                            console.log("AJAX ERROR");

                                            var dialog = new sap.m.Dialog({
                                                title: "Mensaje de Error",
                                                type: "Message",
                                                state: "Error",
                                                icon: "sap-icon://accept",
                                                content: new sap.m.Text({
                                                    text: "error."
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
                                });
                            }.bind(this),
                            type: "Emphasized",
                            text: "Sí"
                        }),
                        endButton: new sap.m.Button({
                            press: function () {
                                dialogMensaje.destroy();

                            }.bind(this),
                            type: "Emphasized",
                            text: "No"
                        }),
                        afterClose: function () {
                            dialogMensaje.destroy();
                        },


                    });
                    dialogMensaje.open();
                } else {
                    sap.m.MessageToast.show("Se requiere seleccionar solo estado pre-registrado");
                }


            } else {

                sap.m.MessageToast.show("Se requiere seleccionar un solo registro");
            }
        },
        f_vis_doc: function () {
            var oModelMyParam = this.getView().getModel("myParam");
            this.getView().setBusy(true);
            var items = this.getView().byId("idTableMonitor").getSelectedItems();
            if (items.length == 1) {
                var objeto = items[0].getBindingContext("myParam").getObject();
                var usersociedad = oModelMyParam.getProperty("/usuarioSociedad");
                var usuarioruc = oModelMyParam.getProperty("/usuarioRuc");
                var num = objeto.US_RUC.toString();
                var referencia = objeto.REFERENCIA.substring(objeto.REFERENCIA.indexOf("-") + 1);
                //var referencia = objeto.REFERENCIA.substring(objeto.REFERENCIA.indexOf("F"));
                https://rivercon-com-s-a-c---cpea--jrc-smartprovider-ksll57cm-j2e993c5a.cfapps.br10.hana.ondemand.com/index.html#/Vista_Principal/1100/20461642706/20429040583/F008-00010625
                /* sap.m.URLHelper.redirect("https://rivercon-com-s-a-c---cpea--jrc-smartprovider-ksll57cm-j2e993c5a.cfapps.br10.hana.ondemand.com/index.html#/Vista_Principal/" + usersociedad + "/" + usuarioruc + "/" + num + "/" + referencia, false); */
                window.open(
                    "https://rivercon-com-s-a-c---cpea--jrc-smartprovider-ksll57cm-j2e993c5a.cfapps.br10.hana.ondemand.com/index.html#/Vista_Principal/"
                    + usersociedad + "/" + usuarioruc + "/" + num + "/" + referencia,
                    "_blank"
                );
                this.getView().setBusy(false);
            } else {
                this.getView().setBusy(false);
                sap.m.MessageToast.show("Se requiere seleccionar un solo registro");
            }
        },
        f_vis_rec: function () {
            var oModelMyParam = this.getView().getModel("myParam");

            var items = this.getView().byId("idTableMonitor").getSelectedItems();

            if (items.length == 1) {
                var objeto = items[0].getBindingContext("myParam").getObject();
                if (objeto.ESTADO == "P") {
                    var dialogMensaje = new sap.m.Dialog({
                        draggable: true,
                        resizable: true,
                        contentWidth: "400px",
                        icon: "sap-icon://unpaid-leave",
                        title: "Rechazar  ",
                        content: [
                            new sap.m.Label({
                                text: "¿Seguro que desea realizar el rechazo ",
                                width: "100%"
                            }), new sap.m.Input({
                                maxLength: 50,
                                id: "idliqrec",
                                valueStateText: "El campo motivo rechazo no debe estar vacío.",
                                placeholder: "Ingrese motivo rechazo...",
                                width: "100%"
                            })

                        ],
                        state: "Warning",
                        type: "Message",
                        beginButton: new sap.m.Button({
                            press: function () {
                                var oModel = this.getView().getModel("myParam");

                                var items = this.getView().byId("idTableMonitor").getSelectedItems();
                                var objeto = items[0].getBindingContext("myParam").getObject();
                                var num = objeto.US_RUC.toString();
                                var referencia = objeto.REFERENCIA;
                                var motivo = sap.ui.getCore().byId("idliqrec").getValue();
                                new Promise((resolve, reject) => {
                                    let oEnvOdata = {
                                        "METHOD": "O",
                                        "NIF_EMP_USR": num,
                                        "REF_DOC": referencia,
                                        "NOTA": motivo,
                                    }
                                    var oHeaders = { 'X-CSRF-Token': this.token };
                                    $.ajax('/cpdb2/postRegSAP.php?SOC=' + oModel.getProperty("/usuarioSociedad"), { //MM-AJUSTES-20250603
                                        async: false,
                                        method: 'POST',
                                        headers: oHeaders,
                                        data: oEnvOdata ? JSON.stringify(oEnvOdata) : undefined,
                                        cache: false,
                                        success: function (response) {
                                            console.log("AJAX SUCCESS");


                                            var dialog = new sap.m.Dialog({
                                                title: "Mensaje de Exito",
                                                type: "Message",
                                                state: "Success",
                                                icon: "sap-icon://accept",
                                                content: new sap.m.Text({
                                                    text: "Se registró correctamente el rechazo."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "Aceptar",
                                                    press: function () {
                                                        this.getDataResFacReg3();
                                                        dialogMensaje.close();

                                                        dialog.close();
                                                    }.bind(this)
                                                }),
                                                afterClose: function () {
                                                    dialog.destroy();
                                                }
                                            });
                                            dialog.open();
                                        }.bind(this),
                                        error: function (data) {
                                            console.log("AJAX ERROR");

                                            var dialog = new sap.m.Dialog({
                                                title: "Mensaje de Error",
                                                type: "Message",
                                                state: "Error",
                                                icon: "sap-icon://accept",
                                                content: new sap.m.Text({
                                                    text: "error."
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
                                });
                            }.bind(this),
                            type: "Emphasized",
                            text: "Sí"
                        }),
                        endButton: new sap.m.Button({
                            press: function () {
                                dialogMensaje.destroy();

                            }.bind(this),
                            type: "Emphasized",
                            text: "No"
                        }),
                        afterClose: function () {
                            dialogMensaje.destroy();
                        },


                    });
                    dialogMensaje.open();
                } else {
                    sap.m.MessageToast.show("Se requiere seleccionar solo estado pre-registrado");
                }


            } else {

                sap.m.MessageToast.show("Se requiere seleccionar un solo registro");
            }
        },
        onPressSolicitud: function () {
            this.getView().setBusy(true);
            var items = this.getView().byId("idTableMonitor").getSelectedItems();
            if (items.length !== 0) {
                var objeto = items[0].getBindingContext("myParam").getObject();

                var num = objeto.ID_DOC.toString();
                var url = "/odataent/odata2.svc/";
                var oModelMyParam = this.getView().getModel("myParam");


                var datarel = oModelMyParam.getProperty("/datarel");

                datarel = datarel.filter(item => //MM-AJUSTES-20250917
                    item.ID_DOC === num
                );
                oModelMyParam.setProperty("/listResFacDet", datarel);
                this.getRouter().navTo("Vista_Doc_Detail");
                this.getView().setBusy(false);
                /*oModel.read("/T_RG_SOL_PRDs(NRO_SOL='" + num + "',TIP_SOL='" + tip + "')", {*/

            } else {
                this.getView().setBusy(false);
                sap.m.MessageToast.show("Se requiere seleccionar");
            }

        },
        onPressSolicitud2: function () {
            this.getView().setBusy(true);
            var items = this.getView().byId("idTableMonitor").getSelectedItems();
            if (items.length == 1) {
                var objeto = items[0].getBindingContext("myParam").getObject();

                var num = objeto.ID_DOC.toString();
                var url = "/odataent/odata2.svc/";
                var oModelMyParam = this.getView().getModel("myParam");


                var datarel = oModelMyParam.getProperty("/datarel");

                datarel = datarel.filter(item => //MM-AJUSTES-20250917
                    item.ID_DOC === num
                );

                var dataing = oModelMyParam.getProperty("/dataing");
                var llave = {};
                var vector = [];
                for (var i = 0; i < datarel.length; i++) {
                    llave = {}
                    llave.ID_DOC = datarel[i].ID_DOC;
                    var dataing = oModelMyParam.getProperty("/dataing");
                    dataing = dataing.filter(item => //MM-AJUSTES-20250917
                        item.DOC_ING === datarel[i].DOC_ING && item.DOC_ING_ANO === datarel[i].DOC_ING_ANO && item.POS_ING === datarel[i].POS_ING
                    );
                    llave.OC_ING = dataing[0].OC_ING;
                    llave.OC_ING_POS = dataing[0].OC_ING_POS;
                    llave.DOC_ING = dataing[0].DOC_ING;
                    llave.POS_ING = dataing[0].POS_ING;
                    llave.DESC_ITEM = dataing[0].DESC_ITEM;
                    llave.CANT_ITEM = dataing[0].CANT_ITEM;
                    llave.UN_ITEM = dataing[0].UN_ITEM;
                    llave.IMP_ITEM = dataing[0].IMP_ITEM;
                    llave.MON_ITEM = dataing[0].MON_ITEM;
                    vector.push(llave)
                }


                oModelMyParam.setProperty("/listResFacrelat", vector);
                this.getRouter().navTo("Vista_Doc_Relat");
                this.getView().setBusy(false);
                /*oModel.read("/T_RG_SOL_PRDs(NRO_SOL='" + num + "',TIP_SOL='" + tip + "')", {*/

            } else {
                this.getView().setBusy(false);
                sap.m.MessageToast.show("Se requiere seleccionar un solo  registro");
            }

        },
        btnSeleccionarFiltros: function () {
            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");


            var oDialog = new sap.m.Dialog({
                icon: 'sap-icon://filter',
                title: "Asigne filtros",
                resizable: true,
                draggable: true,
                contentWidth: "350px",
                type: "Message",
                content: [
                    new sap.m.Toolbar({
                        height: "auto", width: "100%",
                        content: [new sap.m.Label({ text: "Sociedad : ", textAlign: "Right", width: "30%" }),
                        new sap.m.Input({ id: "idSociedad", value: "", placeholder: "Ingrese una sociedad ...", maxLength: 30, width: "70%", editable: true })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto", width: "100%",
                        content: [new sap.m.Label({ text: "Proveedor : ", textAlign: "Right", width: "30%" }),
                        new sap.m.Input({ id: "idProveedor", value: "", placeholder: "Ingrese un proveedor ...", maxLength: 30, width: "70%", editable: true })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Fecha Registro Portal: ",
                            width: "40%",
                            textAlign: "Left",
                            design: "Bold"
                        }), new sap.m.DatePicker("idFecDesde", {
                            valueStateText: "El campo fecha desde no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaDesde"),
                            width: "30%"
                        }), new sap.m.DatePicker("idFecHasta", {
                            valueStateText: "El campo fecha hasta no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaHasta"),
                            width: "30%"
                        })]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Fecha Emisión: ",
                            width: "40%",
                            textAlign: "Left",
                            design: "Bold"
                        }), new sap.m.DatePicker("idFecDesdev2", {
                            valueStateText: "El campo fecha desde no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaDesde"),
                            width: "30%"
                        }), new sap.m.DatePicker("idFecHastav2", {
                            valueStateText: "El campo fecha hasta no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaHasta"),
                            width: "30%"
                        })]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Fecha Vencimiento: ",
                            width: "40%",
                            textAlign: "Left",
                            design: "Bold"
                        }), new sap.m.DatePicker("idFecDesdev3", {
                            valueStateText: "El campo fecha desde no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaDesde"),
                            width: "30%"
                        }), new sap.m.DatePicker("idFecHastav3", {
                            valueStateText: "El campo fecha hasta no debe estar vacío.",
                            valueFormat: "yyyyMMdd",
                            displayFormat: "yyyy-MM-dd",
                            dateValue: oModel.getProperty("/fechaHasta"),
                            width: "30%"
                        })]
                    }),
                    new sap.m.Toolbar({
                        height: "auto", width: "100%",
                        content: [new sap.m.Label({ text: "Estado : ", textAlign: "Right", width: "30%" }),
                        new sap.m.ComboBox({
                            id: "idEstado", valueStateText: "Se requiere seleccionar un estado.", placeholder: "Seleccione un estado ...",
                            items: { path: "/listEstado", template: new sap.ui.core.Item({ key: "{codigo}", text: "{codigo} - {descripcion}" }) }, width: "70%"
                        })
                        ]
                    }),
                    new sap.m.Label({
                        text: "",
                        width: "100%"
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
        f_buscar_documentos: async function () {

            var oModel = this.getView().getModel("myParam");
            var v_btp_user = "test";
            var dataRes = "";
            var datadocdet = "";
            var datadocrel = "";

            var v_clientes = "test";

            /*if (v_cliente == "") {
                MessageToast.show("Ingresar Cliente");
                return;
            }*/

            //realizar accion busqueda de Correo Electronico

            try {

                dataRes = [
                    { "ID_DOC": "100001", "ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311", "ABC3": "2060147131", "ABC4": "GRUPO CIMENTA S.A.C", "ABC5": "CP02", "ABC6": "01", "ABC7": "E001-0000086", "ABC8": "01", "ABC9": "15.09.2025", "ABC10": "15.09.2025", "ABC11": "26.09.2025", "ABC12": "19.09.2025", "ABC13": "19.09.2025", "ABC15": "C1", "ABC16": "5105600481", "ABC17": "2025", "ABC18": "5100000283", "ABC19": "2819.12", "ABC20": "507.44", "ABC21": "3326.56", "ABC22": "PEN", "ABC23": "LADRILLO ARTESANAL 21 X 12 X 6 CM" },
                    { "ID_DOC": "100001", "ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311", "ABC3": "2060147131", "ABC4": "GRUPO CIMENTA S.A.C", "ABC5": "CP02", "ABC6": "01", "ABC7": "E001-0000086", "ABC8": "01", "ABC9": "15.09.2025", "ABC10": "15.09.2025", "ABC11": "26.09.2025", "ABC12": "19.09.2025", "ABC13": "19.09.2025", "ABC15": "C1", "ABC16": "5105600481", "ABC17": "2025", "ABC18": "5100000283", "ABC19": "2819.12", "ABC20": "507.44", "ABC21": "3326.56", "ABC22": "PEN", "ABC23": "LADRILLO ARTESANAL 21 X 12 X 6 CM" }

                ],
                    datadocdet = [
                        { "ID_DOC": "100001", "POS_DOC": "1", "DESC_ITEM": "LADRILLO CONCRETO 12 CM X 40 CM X 20 CM", "CANTIDAD": "1048", "UND_MED": "NIU", "PU_ITEM": "2.69", "INCTAXCANT": "3.17", "INCTAX": "3326.56" },
                        { "ID_DOC": "100002", "POS_DOC": "1", "DESC_ITEM": "BATERIA 17T114 N2 S09M", "CANTIDAD": "4", "UND_MED": "NIU", "PU_ITEM": "357.59", "INCTAXCANT": "421.95", "INCTAX": "1687.82" }
                    ],
                    datadocrel = [
                        { "ID_DOC": "100001", "OC_ING": "410000267", "OC_ING_POS": "10", "FEC_ING": "19.09.2025", "REF_ING": "09-T001-00012345", "HES": "5000000908", "DOC_ING": "5000000908", "POS_ING": "3326.56", "DESC_ITEM": "3326.56" },
                        { "ID_DOC": "100002", "OC_ING": "410000299", "OC_ING_POS": "10", "FEC_ING": "28.10.2025", "REF_ING": "T033-00012528", "HES": "5000001003", "DOC_ING": "5000000908", "POS_ING": "1687.82", "DESC_ITEM": "3326.56" }
                    ]

                if (dataRes != undefined && dataRes[0] != undefined && dataRes[0].type != undefined && dataRes[0].type == "E") {
                    console.log('dataRes1'); console.log(dataRes);
                    //if(dataRes[0].MESSAGE == undefined){ MessageToast.show("Error en la respuesta al servidor, póngase en contacto con el proveedor"); }
                    //else { MessageToast.show("Error en la respuesta al servidor, póngase en contacto con el proveedor (" + dataRes[0].MESSAGE + ")");  }
                    //return;
                }
                else {
                    console.log('urlAjax1'); console.log(urlAjax);
                    console.log('dataRes11'); console.log(dataRes);
                    oModel.setProperty("/buscar_documentos", dataRes);
                }

            } catch (error) {
                dataRes = [
                    { "ID_DOC": "100001", "ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311", "ABC3": "2060147131", "ABC4": "GRUPO CIMENTA S.A.C", "ABC5": "CP02", "ABC6": "01", "ABC7": "E001-0000086", "ABC8": "01", "ABC9": "15.09.2025", "ABC10": "15.09.2025", "ABC11": "26.09.2025", "ABC12": "19.09.2025", "ABC13": "19.09.2025", "ABC15": "C1", "ABC16": "5105600481", "ABC17": "2025", "ABC18": "5100000283", "ABC19": "2819.12", "ABC20": "507.44", "ABC21": "3326.56", "ABC22": "PEN", "ABC23": "LADRILLO ARTESANAL 21 X 12 X 6 CM" },
                    { "ID_DOC": "100001", "ESTADO": "X", "VBELN": "M", "ABC1": "1100", "ABC2": "20601471311", "ABC3": "2060147131", "ABC4": "GRUPO CIMENTA S.A.C", "ABC5": "CP02", "ABC6": "01", "ABC7": "E001-0000086", "ABC8": "01", "ABC9": "15.09.2025", "ABC10": "15.09.2025", "ABC11": "26.09.2025", "ABC12": "19.09.2025", "ABC13": "19.09.2025", "ABC15": "C1", "ABC16": "5105600481", "ABC17": "2025", "ABC18": "5100000283", "ABC19": "2819.12", "ABC20": "507.44", "ABC21": "3326.56", "ABC22": "PEN", "ABC23": "LADRILLO ARTESANAL 21 X 12 X 6 CM" }

                ],
                    datadocdet = [
                        { "ID_DOC": "100001", "POS_DOC": "1", "DESC_ITEM": "LADRILLO CONCRETO 12 CM X 40 CM X 20 CM", "CANTIDAD": "1048", "UND_MED": "NIU", "PU_ITEM": "2.69", "INCTAXCANT": "3.17", "INCTAX": "3326.56" },
                        { "ID_DOC": "100002", "POS_DOC": "1", "DESC_ITEM": "BATERIA 17T114 N2 S09M", "CANTIDAD": "4", "UND_MED": "NIU", "PU_ITEM": "357.59", "INCTAXCANT": "421.95", "INCTAX": "1687.82" }
                    ],
                    datadocrel = [
                        { "ID_DOC": "100001", "OC_ING": "410000267", "OC_ING_POS": "10", "FEC_ING": "19.09.2025", "REF_ING": "09-T001-00012345", "HES": "5000000908", "DOC_ING": "5000000908", "POS_ING": "3326.56", "DESC_ITEM": "3326.56" },
                        { "ID_DOC": "100002", "OC_ING": "410000299", "OC_ING_POS": "10", "FEC_ING": "28.10.2025", "REF_ING": "T033-00012528", "HES": "5000001003", "DOC_ING": "5000000908", "POS_ING": "1687.82", "DESC_ITEM": "3326.56" }
                    ]

                BusyIndicator.hide();

                //if(error == undefined){ MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor"); }
                //else { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.descripcion + ")"); }
                return;
            }

        },
        getDataResFacReg2: function () {//

            if (true) {
                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);
                this.getView().byId("idTableMonitor").setBusy(true);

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
                            llave.SOCIEDAD = oModel.getProperty("/usuarioSociedad");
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
                        oModel.setProperty("/listResFacMon", vector);
                        this.getView().byId("idTableMonitor").setBusy(false);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        oModel.setProperty("/listResFacMon", []);
                        this.getView().byId("idTableMonitor").setBusy(false);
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

        formatoValorFecha2: function (fechaISO) {

            if (!fechaISO || typeof fechaISO !== "string" || fechaISO.trim() === "" || fechaISO.trim() === "0000-00-00") {
                return "";
            }

            const partes = fechaISO.split("-");
            if (partes.length !== 3) {
                return "";
            }

            const [anio, mes, dia] = partes;

            return `${dia}.${mes}.${anio}`;
        },

        formatoValorFecha3: function (fec, sFecRegistro, sEstado) {

            if (fec !== "" && fec !== null && fec !== undefined && fec !== "0000-00-00") {
                return fec;
            } else {
                if (sEstado === "P") {
                    return sFecRegistro;
                } else {
                    return "";
                }
            }
        },

        formatoValorFecha4: function (fechaISO) {

            if (!fechaISO || typeof fechaISO !== "string" || fechaISO.trim() === "" || fechaISO.trim() === "0000-00-00") {
                return "";
            }

            // Crear fecha desde formato ISO (yyyy-MM-dd)
            const fechaIngresada = new Date(fechaISO);

            // Validación extra
            if (isNaN(fechaIngresada.getTime())) {
                return "";
            }

            // Fecha de sistema
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);

            // Normalizar fecha ingresada
            fechaIngresada.setHours(0, 0, 0, 0);

            // Diferencia en ms → días
            const diffMs = hoy.getTime() - fechaIngresada.getTime();
            const diffDias = Math.round(diffMs / (1000 * 60 * 60 * 24));

            return diffDias;
        },

        getDataResFacReg3: function () {//

            if (true) {
                var oView = this.getView();
                var oModel = oView.getModel("myParam");
                oView.setModel(oModel);
                this.getView().byId("idTableMonitor").setBusy(true);

                //var url = "/odatabnv/odata2.svc/";
                var url = "" + this.varTableURL + "/";
                var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);


                var varUsuario = oModel.getProperty("/usuarioLogin");
                var varRUC = oModel.getProperty("/usuarioRuc");
                var FecRegD = this.getView().byId("picker_Pedido33").getValue();//2025-01-01
                var FecRegH = this.getView().byId("picker_Pedido334").getValue();//2025-12-05
                var FecEmD = this.getView().byId("picker_Pedido44").getValue();//2025-01-01
                var FecEmH = this.getView().byId("picker_Pedido445").getValue();          //2025-12-31      
                var allFilters = [];
                var sorters = [];
                var filter;
                var sorter;
                filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
                allFilters.push(filter);
                filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, varRUC);
                allFilters.push(filter);
                var varEstado = this.getView().byId("cmbIidEstado").getSelectedItem().getKey();
                var varEstado1 = this.byId("cmbIidEstado").getSelectedKey();
                var varEscenario = this.byId("cmbIidEscenario").getSelectedKey();


                // PARAMETRO SOLO PARA ADMIN
                var oModelM = this.getView().getModel("myParam");
                let o_tipo_de_usuario = oModelM.getProperty("/listTipoDeUsuario");
                let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModelM.getProperty("/usuarioLoginID") : "";

                var oIdFactura = this.getView().byId("idIdFactura").getValue().trim();
                var oRucProveedor = this.getView().byId("idRucProveedor").getValue().trim();
                /* var oCheckIdFactura = oModelM.getProperty("/gIdFactura")
                var oCheckRucProveedor = oModelM.getProperty("/gRucProveedor")

                var varIdFactura = "";
                var varRucProveedor = "";
                if (oCheckIdFactura) {
                    varIdFactura = oIdFactura;
                }
                if (oCheckRucProveedor) {
                    varRucProveedor = oRucProveedor;
                } */

                if (FecRegD.trim() === "" || FecRegH.trim() === "" || FecEmD.trim() === "" || FecEmH.trim() === "" || varEstado1.trim() === "" || varEscenario.trim() === "") {
                    sap.m.MessageToast.show("Debe ingresar todos los campos obligatorios");
                    this.getView().byId("idTableMonitor").setBusy(false);
                    return;
                }

                var oUrl = "";
                if (varEstado === "T") {
                    oUrl = "/cpdb2/getFactSAP?RUC=" + varRUC + "&" + varUsuario + "&FecRegD=" + FecRegD + "&FecRegH=" + FecRegH + "&FecEmD=" + FecEmD + "&FecEmH=" + FecEmH + "&PROV=" + oRucProveedor;
                } else {
                    oUrl = "/cpdb2/getFactSAP?RUC=" + varRUC + "&" + varUsuario + "&FecRegD=" + FecRegD + "&FecRegH=" + FecRegH + "&FecEmD=" + FecEmD + "&FecEmH=" + FecEmH + "&Est=" + varEstado + "&PROV=" + oRucProveedor;
                }

                $.ajax({ //MM-AJUSTES-20250603
                    type: "GET",
                    cache: false,
                    //"getFactSAP?RUC=20508891149&20100082803&FecRegD=2025-01-01&FecRegH=2025-12-05&FecEmD=2025-01-01&FecEmH=2025-12-31"
                    //url: "/cpdb2/getReg.php?SOC=" + oModelM.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario,
                    url: oUrl,
                    success: function (response) {
                        let data = (response).T_DOC;
                        console.log(data);
                        let datarel = (response).T_DOC_REL;
                        console.log(datarel);
                        let dataING = (response).T_ING_DET;
                        console.log(dataING);
                        /* data = data.filter(item => //MM-AJUSTES-20250917
                            item.NIF_EM === varRUC && item.NIF_EMP_USR === varUsuario
                        ); */
                        if (oRucProveedor.trim() !== "") {
                            data = data.filter(item => //MM-AJUSTES-20251129
                                item.NIF_EM === varRUC && item.NIF_EMP_USR === oRucProveedor
                            );
                        } else {
                            data = data.filter(item => //MM-AJUSTES-20251129
                                item.NIF_EM === varRUC
                            );
                        }

                        if (oIdFactura.trim() !== "") {
                            data = data.filter(item => //MM-AJUSTES-20251129
                                item.REF_DOC === oIdFactura
                            );
                        }

                        let key = this.byId("cmbIidEscenario").getSelectedKey();

                        let filtered = [];

                        switch (key) {

                            case "T":
                                filtered = data;
                                break;
                            case "M":
                                let idsM = datarel
                                    .filter(rel => rel.TIPO_DOC_ING === "M")
                                    .map(rel => rel.ID_DOC);

                                filtered = data.filter(doc => idsM.includes(doc.ID_DOC));
                                break;

                            case "S":
                                let idsS = datarel
                                    .filter(rel => rel.TIPO_DOC_ING === "S")
                                    .map(rel => rel.ID_DOC);

                                filtered = data.filter(doc => idsS.includes(doc.ID_DOC));
                                break;

                            case "O":
                                let idsConRelacion = datarel.map(rel => rel.ID_DOC);

                                filtered = data.filter(doc => !idsConRelacion.includes(doc.ID_DOC));
                                break;
                        }

                        console.log("RESULTADO FILTRADO:", filtered);

                        let o_vector = [];
                        let o_llave = {};
                        filtered.forEach(reg => {
                            o_llave = {};
                            o_llave.ID_DOC = reg.ID_DOC;
                            o_llave.EM_RUC = reg.NIF_EM;
                            o_llave.ESTADO = reg.EST_DOC;

                            o_llave.FC_FEC_EMISION = this.fun_separar_fecha_hora(reg.FEC_EMISION)[0].Dato;
                            o_llave.ERP_FEC_CONT = reg.ERP_FEC_CONT === null ? "" : reg.ERP_FEC_CONT;
                            o_llave.FC_FEC_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[0].Dato;
                            o_llave.FC_HORA_REGISTRO = this.fun_separar_fecha_hora(reg.FEC_CREA)[1].Dato;
                            o_llave.FC_USER_REGISTRO = reg.NIF_EMP_USR;
                            o_llave.FEC_JOB = reg.ERP_FEC_BASE === null ? "" : reg.ERP_FEC_BASE;
                            o_llave.FEC_PAGO = reg.ERP_FEC_PAGO === null ? "" : reg.ERP_FEC_PAGO;
                            o_llave.FEC_VENCIMIENTO = reg.FEC_VENCIMIENTO;
                            o_llave.ID_FACTURA = reg.REF_DOC.substring(3, reg.REF_DOC.length);
                            o_llave.MONEDA = reg.MONEDA;
                            o_llave.NOM_COMERCIAL = reg.NAME_EMP_USR;
                            /* o_llave.NOM_DEM_RAZ = reg.REGNAME_EMP_USER; */
                            o_llave.NOM_DEM_RAZ_ADQ = reg.REGNAME;
                            o_llave.RUC_ADQ = reg.NIF_EM;
                            o_llave.TASA_IGV = parseInt(reg.POR_TAX1).toString() + "%";
                            o_llave.TIPO_CARGA = reg.ID_DOC;//reg.TIPO_DOC_ING;
                            o_llave.TIPO_DOC = reg.TIPO_DOC;
                            let o_total_dTIPO_CARGA = parseFloat(reg.TOTAL) - parseFloat(reg.TOTAL_TAX1);
                            o_llave.TOTAL_DESC = "";
                            o_llave.TOTAL_IGV = reg.TOTAL_TAX1;
                            o_llave.TOTAL_IMP = reg.TOTAL;
                            o_llave.UBL = reg.UBL;
                            o_llave.US_RUC = reg.NIF_EMP_USR;
                            o_llave.ERP_BANCO = reg.ERP_BANCO; //MM-AJUSTES-20250917
                            o_llave.ERP_COND_PAGO = reg.ERP_COND_PAGO; //MM-AJUSTES-20250917
                            o_llave.TIPO_DOC = reg.TIPO_DOC; //MM-AJUSTES-20250917
                            o_llave.ID_RET_ER = reg.ID_RET_ER; //MM-AJUSTES-20250917
                            o_llave.CAT_TAX1 = reg.CAT_TAX1; //MM-AJUSTES-20250917

                            //o_llave.ERP_CAMPO1 = reg.ERP_CAMPO1; //GM-AJUSTES-20252111
                            //o_llave.ERP_FEC_EST_P = reg.ERP_FEC_EST_P; //MM-AJUSTES-20250917
                            //o_llave.ERP_FEC_PDET = reg.ERP_FEC_PDET; //MM-AJUSTES-20250917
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
                            llave.ID_DOC = oModelJSON.getData()[i].ID_DOC;
                            llave.NOM_COMERCIAL = oModelJSON.getData()[i].NOM_COMERCIAL;
                            llave.US_RUC = oModelJSON.getData()[i].US_RUC;
                            llave.SOCIEDAD = oModel.getProperty("/usuarioSociedad");
                            llave.ESTADO = oModelJSON.getData()[i].ESTADO;
                            llave.ESTADO2 = this.formatoEstado(oModelJSON.getData()[i].ESTADO);
                            llave.TIPO_CARGA = (datarel.filter(a => a.ID_DOC == oModelJSON.getData()[i].TIPO_CARGA).map(a => a.TIPO_DOC_ING)[0] == undefined) ? "otros" : (datarel.filter(a => a.ID_DOC == oModelJSON.getData()[i].TIPO_CARGA).map(a => a.TIPO_DOC_ING)[0]);
                            llave.TIPO_CARGA2 = this.formatoTipoCarga(oModelJSON.getData()[i].TIPO_CARGA);
                            this.formatoComprobante(oModelJSON.getData()[i].ID_FACTURA);
                            llave.REFERENCIA = oModelJSON.getData()[i].TIPO_DOC + "-" + this.formatoComprobante(oModelJSON.getData()[i].ID_FACTURA);
                            llave.FC_FEC_EMISION = oModelJSON.getData()[i].FC_FEC_EMISION;
                            llave.ERP_FEC_CONT = oModelJSON.getData()[i].ERP_FEC_CONT;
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
                            llave.ERP_COND_PAGO = oModelJSON.getData()[i].ERP_COND_PAGO; //MM-AJUSTES-20250917
                            llave.TIPO_DOC = oModelJSON.getData()[i].TIPO_DOC; //MM-AJUSTES-20250917
                            llave.ID_RET_ER = oModelJSON.getData()[i].ID_RET_ER; //MM-AJUSTES-20250917
                            llave.CAT_TAX1 = oModelJSON.getData()[i].CAT_TAX1; //MM-AJUSTES-20250917
                            llave.DIASTRANS = this.formatoValorFecha4(oModelJSON.getData()[i].FC_FEC_EMISION); //MM-AJUSTES-20250917
                            //llave.ERP_CAMPO1 = oModelJSON.getData()[i].ERP_CAMPO1; //GM-AJUSTES-20252111
                            //llave.ERP_FEC_EST_P = oModelJSON.getData()[i].ERP_FEC_EST_P; //MM-AJUSTES-20250917
                            //llave.ERP_FEC_PDET = oModelJSON.getData()[i].ERP_FEC_PDET; //MM-AJUSTES-20250917                           
                            vector.push(llave);
                        }

                        var varAlertaRechazo = this.byId("cmbIidAlertaRechazo").getSelectedKey();

                        if (varAlertaRechazo === "0") {           // Hoy 
                            vector = vector.filter(x => x.DIASTRANS === 7);

                        } else if (varAlertaRechazo === "3") {    // 3 días → 4, 5 y 6
                            vector = vector.filter(x => [4, 5, 6].includes(x.DIASTRANS));

                        } else if (varAlertaRechazo === "5") {    // 5 días → 2 y 3
                            vector = vector.filter(x => [2, 3].includes(x.DIASTRANS));
                        }

                        vector.sort((a, b) => (a.DIASTRANS > b.DIASTRANS) ? -1 : ((b.DIASTRANS > a.DIASTRANS) ? 1 : 0));
                        oModel.setProperty("/listResFacMon", vector);
                        oModel.setProperty("/datarel", response.T_DOC_REL);
                        oModel.setProperty("/dataing", response.T_ING_DET);
                        this.getView().byId("idTableMonitor").setBusy(false);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        oModel.setProperty("/listResFacMon", []);
                        this.getView().byId("idTableMonitor").setBusy(false);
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
        //FUNCIONES GENERALES  f_AjaxPost: f_AjaxGet:
        f_ajax: function (metodo, url, dataForm = undefined) {
            var credentials = btoa(`${usuario}:${password}`);
            return new Promise((resolve, reject) => {
                var ajaxConfig = {
                    type: metodo,
                    url: url,
                    headers: {
                        "Authorization": `Basic ${credentials}`,
                        "X-Requested-With": "XMLHttpRequest",
                        "Content-Type": "application/json"
                    },
                    success: function (result) {
                        resolve(result);
                    },
                    error: function (error) {
                        var str_error = '';
                        console.log('error_rev'); console.log(error);
                        if (error.responseJSON != undefined && error.responseJSON.ITAB != undefined) {
                            for (var i = 0; i < error.responseJSON.ITAB.length; i++) {
                                if (str_error == '') {
                                    str_error = error.responseJSON.ITAB[i].MESSAGE;
                                } else {
                                    str_error = str_error + "; " + error.responseJSON.ITAB[i].MESSAGE;
                                }
                            }
                        } else {
                            if (error.statusText != undefined) { str_error = "Ocurrió un error (" + error.statusText + ")"; }
                            else { str_error = "Ocurrió un error" }
                        }
                        var errorObj = { cod: 'Error', descripcion: str_error };
                        reject(errorObj);
                    }
                };

                if (metodo === 'POST') {
                    ajaxConfig.type = 'POST';
                    ajaxConfig.data = dataForm ? JSON.stringify(dataForm) : undefined;
                }

                $.ajax(ajaxConfig);
            });
        },
        f_arrow_right: function (oEvent) {

            console.log('oEvent', oEvent);
            var oModel = this.getView().getModel("myParam");
            var sModelPath = oEvent.getSource().getBindingContext("myParam").getPath();

            var v_razon_social = this.getView().byId("table_buscar_documentos").getModel("myParam").getProperty(sModelPath + "/RAZON_SOCIAL");
            oModel.setProperty("/razon_social_seleccionada", v_razon_social);

            this.byId("txt_clientes").setValue(v_razon_social);

            this.byId("icontab_correo").setSelectedKey("ENVIO");

            this.f_buscar_documentos();


        },

        metAdaptarFiltrosInicio: function () {

            var oModel = this.getView().getModel("myParam");

            oModel.setProperty("/gIdFactura", false);
            oModel.setProperty("/gRucProveedor", false);
        },

        handleSortButtonPressed: function () {

            var oView = this.getView();
            if (!this.pDialog_sort) {
                this.pDialog_sort = Fragment.load({
                    id: oView.getId(),
                    name: "nsntpp.uisapui5ntppqas.view.fragments.dgSortDialog",
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }
            this.pDialog_sort.then(function (oDialog) {
                oDialog.open();
            }.bind(this));
        },

        handleSortDialogConfirm: function (oEvent) {
            var oTable = this.byId("idTableMonitor"),
                mParams = oEvent.getParameters(),
                oBinding = oTable.getBinding("items"),
                sPath,
                bDescending,
                aSorters = [];

            sPath = mParams.sortItem.getKey();
            bDescending = mParams.sortDescending;
            aSorters.push(new Sorter(sPath, bDescending));

            // apply the selected sort and group settings
            oBinding.sort(aSorters);
        },

        onPressAdaptarFiltros: function (evt) {

            var oModel = this.getView().getModel("myParam");

            var dialog2 = new sap.m.Dialog({
                title: 'Adaptar Filtros',
                icon: "sap-icon://add-filter",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "300px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox({
                                id: "idCheckBox01",
                                text: "Fecha registro portal",
                                valueState: "Warning",
                                selected: true,
                                enabled: false,
                                width: "100%",
                                select: function (evt) {
                                    var key = evt.getSource().getSelected();
                                    if (key) {

                                    } else {

                                    }
                                }
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox({
                                id: "idCheckBox02",
                                text: "Fecha Emisión",
                                valueState: "Warning",
                                selected: true,
                                enabled: false,
                                width: "100%",
                                select: function (evt) {
                                    var key = evt.getSource().getSelected();
                                    if (key) {

                                    } else {

                                    }
                                }
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox({
                                id: "idCheckBox03",
                                text: "Estado",
                                valueState: "Warning",
                                selected: true,
                                enabled: false,
                                width: "100%",
                                select: function (evt) {
                                    var key = evt.getSource().getSelected();
                                    if (key) {

                                    } else {

                                    }
                                }
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox({
                                id: "idCheckBox04",
                                text: "Tipo Escenario",
                                valueState: "Warning",
                                selected: true,
                                enabled: false,
                                width: "100%",
                                select: function (evt) {
                                    var key = evt.getSource().getSelected();
                                    if (key) {

                                    } else {

                                    }
                                }
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox({
                                id: "idCheckBox05",
                                text: "Fecha Vencimiento",
                                valueState: "Warning",
                                selected: true,
                                enabled: false,
                                width: "100%",
                                select: function (evt) {
                                    var key = evt.getSource().getSelected();
                                    if (key) {

                                    } else {

                                    }
                                }
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox({
                                id: "idCheckBox06",
                                text: "ID factura",
                                valueState: "Warning",
                                selected: oModel.getProperty("/gIdFactura"),
                                enabled: true,
                                width: "100%",
                                select: function (evt) {
                                    var key = evt.getSource().getSelected();
                                    if (key) {

                                    } else {

                                    }
                                }
                            })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [
                            new sap.m.CheckBox({
                                id: "idCheckBox07",
                                text: "RUC de proveedor",
                                valueState: "Warning",
                                selected: oModel.getProperty("/gRucProveedor"),
                                enabled: true,
                                width: "100%",
                                select: function (evt) {
                                    var key = evt.getSource().getSelected();
                                    if (key) {

                                    } else {

                                    }
                                }
                            })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Aceptar',
                    icon: "sap-icon://accept",
                    press: function () {

                        var oModel = this.getView().getModel("myParam");

                        var oIdFactura = sap.ui.getCore().byId("idCheckBox06").getSelected();
                        var oRucProveedor = sap.ui.getCore().byId("idCheckBox07").getSelected();

                        oModel.setProperty("/gIdFactura", oIdFactura);
                        oModel.setProperty("/gRucProveedor", oRucProveedor);

                        dialog2.close();
                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
    });
});