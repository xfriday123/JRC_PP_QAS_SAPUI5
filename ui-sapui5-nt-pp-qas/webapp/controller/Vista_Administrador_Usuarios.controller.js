sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/util/Export",
    "sap/ui/core/util/ExportTypeCSV",
    'sap/ui/export/Spreadsheet'
], function (Controller, Export, ExportTypeCSV, Spreadsheet) {
    "use strict";
    return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Administrador_Usuarios", {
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
        varTableT_SERVICIOS: "",
        token: "",
        onInit: function () {
            var oThis = this;
            oThis.getRouter().getRoute("Vista_Administrador_Usuarios").attachMatched(this._onRouteMatched, this);
            this.getView().addStyleClass("sapUiSizeCompact");
            this.getView().byId("idTableUser").setSelectionMode("None");
            this.getView().byId("idTableUser").setSelectionBehavior("RowOnly");
            this.getView().byId("idTableEmpresa").setSelectionMode("None");
            this.getView().byId("idTableEmpresa").setSelectionBehavior("RowOnly");
            this.getView().byId("idTableServicios").setSelectionMode("None");
            this.getView().byId("idTableServicios").setSelectionBehavior("RowOnly");

            this.getView().byId("idTableDetraccion").setSelectionMode("None");
            this.getView().byId("idTableDetraccion").setSelectionBehavior("RowOnly");
            /* this.getView().byId("idTableMatDetraccion").setSelectionMode("None");
            this.getView().byId("idTableMatDetraccion").setSelectionBehavior("RowOnly");
            this.getView().byId("idTableServDetraccion").setSelectionMode("None");
            this.getView().byId("idTableServDetraccion").setSelectionBehavior("RowOnly"); */

            this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
            this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");
        },

        onAfterRendering: function (oEvent) {

            var oModel = this.getView().getModel("myParam");
            this.token = oModel.getProperty("/token");
            console.log("this.token");
            console.log(this.token);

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
            this.varTableT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_DETRACCION");
            this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION");
            this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION");

            this.getView().byId("idTxtRuc").setValue("");

            var oIconBarEnProcesoPrincipal = this.getView().byId("idTabBarFac");
            oIconBarEnProcesoPrincipal.setSelectedKey("Usuarios");
            this.btnBuscarRuc();

            this.getView().byId("idTxtRuc").setValue("");
        },

        onBeforeRendering: function () {
            this.getView().byId("idTxtRuc").setValue("");
        },
        onExit: function () {
            this.getView().byId("idTxtRuc").setValue("");
        },
        _onRouteMatched: function () {
            this.getView().byId("idTxtRuc").setValue("");

            this.met_obtener_data();

            var oIconBarEnProcesoPrincipal = this.getView().byId("idTabBarFac");
            oIconBarEnProcesoPrincipal.setSelectedKey("Usuarios");
            this.btnBuscarRuc();
            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);
            this.getView().byId("idTextoSociedad").setText(oModel.getProperty("/textoSociedadVistas"));
            this.getView().byId("productInput").setText(oModel.getProperty("/textoProveedorVistas"));
            this.getView().byId("productInputEstan").setText(oModel.getProperty("/textoProveedorVistas"));
            console.log(oModel.getProperty("/listTipoDeUsuario"))
            console.log(oModel.getProperty("/listTipoDeUsuarioID"))
            console.log(oModel.getProperty("/usuarioLoginID"))
            console.log(oModel.getProperty("/textoSociedadVistas"))
            console.log(oModel.getProperty("/usuarioSociedad"))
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
            this.varTableT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_DETRACCION");
            this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION");
            this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION");

            this.getView().byId("idTxtRuc").setValue("");
        },

        met_obtener_data: function () {

            var oView = this.getView();
            var oModel = oView.getModel("myParam");

            $.ajax({
                type: "GET",
                url: "/cpdb2/getDM.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&USR=" + oModel.getProperty("/usuarioLoginID"),
                success: function (response) {
                    const data = JSON.parse(response);
                    let o_paises = data.T_PAIS

                    oModel.setProperty("/listPaises", o_paises);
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
                    let tamTabla = data.T_SOC;

                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla.length; i++) {
                        llave = {};
                        llave.DES_EM = tamTabla[i].DES_EM;
                        llave.RUC_EM = tamTabla[i].NIF_EM;
                        llave.SOC_EM = tamTabla[i].SOCIEDAD;
                        llave.ID_PAIS = tamTabla[i].ID_PAIS;
                        vector.push(llave);
                    }

                    oModel.setProperty("/listEmpresa", vector);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                url: "/cpdb2/getAdminData.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&USR=" + oModel.getProperty("/usuarioLoginID"),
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
                        o_llave.SOCIEDAD = reg.SOCIEDAD;
                        o_llave.US_USUARIO = reg.GPO_AUT === "GADM" ? reg.ID_USR : reg.NIF_EMP_USR;
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    oModel.setProperty("/listUsuarios", o_vector);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });

            $.ajax({
                type: "GET",
                url: "/cpdb2/getAdminData.php?SOC=" + oModel.getProperty("/usuarioSociedad"),
                success: function (response) {
                    const data = JSON.parse(response).T_RET_ITEM;
                    console.log(data);

                    let o_vector = [];
                    let o_llave = {};
                    data.forEach(reg => {
                        o_llave = {};
                        o_llave.NUMTP = reg.ID_RET_ER;
                        o_llave.CHAR1 = "";
                        o_llave.CHAR2 = "";
                        o_llave.FLAG1 = "";
                        o_llave.FLAG2 = "";
                        o_llave.NTBEZ = reg.DESC_IND_RET;
                        o_llave.PRIORIDAD = "1";
                        o_llave.SOCIEDAD = reg.SOCIEDAD;
                        o_vector.push(o_llave);
                    });
                    console.log(o_vector);

                    oModel.setProperty("/listDetraccion", o_vector);

                    /* Tabla de servicios */
                    const data_s = JSON.parse(response).T_VAL_SOC;
                    console.log(data_s);

                    let o_vector_s = [];
                    let o_llave_s = {};
                    data_s.forEach(reg => {
                        o_llave_s = {};

                        if (reg.VAL_SOC === "E1") {
                            o_llave_s.SERVICIO = "Validacion_CPE_SUNAT";
                            o_llave_s.CAMPO1 = "";
                            o_llave_s.CAMPO2 = "";
                            o_llave_s.CAMPO3 = "";
                            o_llave_s.ESTADO = reg.APLICA;
                            o_llave_s.FLAG1 = "";
                            o_llave_s.FLAG2 = "";
                            o_llave_s.FLAG3 = "";
                            o_llave_s.SOCIEDAD = reg.SOCIEDAD;
                            o_vector_s.push(o_llave_s);
                        }

                        if (reg.VAL_SOC === "V1") {
                            o_llave_s.SERVICIO = "Validacion_porcentaje_tolerancia";
                            o_llave_s.CAMPO1 = reg.APLICA === "X" ? "0.05" : "0.00";;
                            o_llave_s.CAMPO2 = "";
                            o_llave_s.CAMPO3 = "";
                            o_llave_s.ESTADO = reg.APLICA;
                            o_llave_s.FLAG1 = "";
                            o_llave_s.FLAG2 = "";
                            o_llave_s.FLAG3 = "";
                            o_llave_s.SOCIEDAD = reg.SOCIEDAD;
                            o_vector_s.push(o_llave_s);
                        }
                    });
                    oModel.setProperty("/T_SERVICIOS", o_vector_s)
                    oModel.setProperty("/listServicios", o_vector_s);

                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });

            var o_detraccion_mat = oModel.getProperty("/T_MAT_DETRACCION");
            var o_detraccion_ser = oModel.getProperty("/T_SERV_DETRACCION");

            oModel.setProperty("/listMatDetraccion", o_detraccion_mat);
            oModel.setProperty("/listServDetraccion", o_detraccion_ser);
        },

        onPressCrearDetraccion: function (evt) {

            var dialog2 = new sap.m.Dialog({
                title: 'Crear Detracción',
                icon: "sap-icon://document-text",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Número : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNumero",
                            placeholder: "Ingrese número (2)...",
                            maxLength: 2,
                            width: "70%",
                            editable: true,
                            liveChange: function (evt) {
                                var valor = evt.getSource();
                                var value = valor.getValue();
                                var valor2 = value.replace(/[^\d]/g, '');
                                valor.setValue(valor2);
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (200) ...",
                            maxLength: 200,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Sociedad : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idPri",
                            placeholder: "Ingrese sociedad (4) ...",
                            maxLength: 4,
                            width: "70%",
                            editable: true
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idNumero"),
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idPri")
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
                            this.getView().setBusy(true);
                            var llave = {};
                            llave.NUMTP = sap.ui.getCore().byId("idNumero").getValue();
                            llave.NTBEZ = sap.ui.getCore().byId("idDes").getValue();
                            llave.SOCIEDAD = sap.ui.getCore().byId("idPri").getValue();
                            llave.CHAR1 = "";
                            llave.CHAR2 = "";
                            llave.FLAG1 = "";
                            llave.FLAG2 = "";
                            console.log(llave);
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();

                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token };

                            this.getView().setBusy(false);
                            dialog2.close();
                            /* $.ajax(this.varTableURL + "/" + this.varTableT_DETRACCION, { //HABILITAR
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    this.getView().setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente la detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    this.getView().setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró la detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            }); */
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
        onPressCrearMatDetraccion: function (evt) {
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var dialog2 = new sap.m.Dialog({
                title: 'Crear Materia de detracción',
                icon: "sap-icon://course-program",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Número de material : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNumero",
                            placeholder: "Ingrese número (18)...",
                            maxLength: 18,
                            width: "70%",
                            editable: true,
                            liveChange: function (evt) {
                                var valor = evt.getSource();
                                var value = valor.getValue();
                                var valor2 = value.replace(/[^\d]/g, '');
                                valor.setValue(valor2);
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (200) ...",
                            maxLength: 200,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "N° de detracción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idPri",
                            valueStateText: "Se requiere seleccionar un n° de detacción.",
                            placeholder: "Seleccione n° de detracción ...", // string
                            items: {
                                path: "/listDetraccion",
                                template: new sap.ui.core.Item({
                                    key: "{NUMTP}",
                                    text: "{NUMTP} - {NTBEZ}"
                                })
                            },
                            width: "70%"
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idNumero"),
                            sap.ui.getCore().byId("idDes")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idPri")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            this.getView().setBusy(true);
                            var llave = {};
                            llave.NUMTP = sap.ui.getCore().byId("idPri").getSelectedItem().getKey();
                            llave.DE_DESCRIPCION = sap.ui.getCore().byId("idDes").getValue();
                            llave.DE_NUM_MATERIAL = sap.ui.getCore().byId("idNumero").getValue();
                            llave.CHAR1 = "";
                            llave.CHAR2 = "";
                            llave.FLAG1 = "";
                            llave.FLAG2 = "";
                            console.log(llave);
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();

                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token };

                            this.getView().setBusy(false);
                            dialog2.close();
                            /* $.ajax(this.varTableURL + "/" + this.varTableT_MAT_DETRACCION, { //HABILITAR
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    this.getView().setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente la materia de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    this.getView().setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró la materia de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            }); */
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
                },
                afterOpen: function () {
                    var selects = [
                        sap.ui.getCore().byId("idPri")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                }.bind(this),
            });
            dialog2.open();
        },
        onPressCrearServDetraccion: function (evt) {
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);

            //Begin I@MM-21/12/2021-Ticket-2021-999

            var checkBox03 = new sap.m.CheckBox({
                id: "idCheckBox03",
                text: "Activo",
                valueState: "Warning",
                selected: false,
                width: "200px",
                enabled: false,
                visible: false,
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(true);
                    }
                }
            });
            var checkBox04 = new sap.m.CheckBox({
                id: "idCheckBox04",
                text: "No Activo",
                valueState: "Warning",
                selected: true,
                width: "auto",
                enabled: false,
                visible: false,
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(true);
                    }
                }
            });
            //End I@MM-21/12/2021-Ticket-2021-999

            var dialog2 = new sap.m.Dialog({
                title: 'Crear Servicio de detracción',
                icon: "sap-icon://ppt-attachment",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Número de servicio : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNumero",
                            placeholder: "Ingrese número (18)...",
                            maxLength: 18,
                            width: "70%",
                            editable: true,
                            liveChange: function (evt) {
                                var valor = evt.getSource();
                                var value = valor.getValue();
                                var valor2 = value.replace(/[^\d]/g, '');
                                valor.setValue(valor2);
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (200) ...",
                            maxLength: 200,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "N° de detracción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idPri",
                            valueStateText: "Se requiere seleccionar un n° de detacción.",
                            placeholder: "Seleccione n° de detracción ...", // string
                            items: {
                                path: "/listDetraccion",
                                template: new sap.ui.core.Item({
                                    key: "{NUMTP}",
                                    text: "{NUMTP} - {NTBEZ}"
                                })
                            },
                            width: "70%"
                        })
                        ]
                    }),
                    //Begin I@MM-21/12/2021-Ticket-2021-999
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        visible: false,
                        content: [new sap.m.Label({
                            text: "Sujeto a valor referencial : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            checkBox03,
                            checkBox04
                        ]
                    }),
                    //End I@MM-21/12/2021-Ticket-2021-999
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idNumero"),
                            sap.ui.getCore().byId("idDes")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idPri")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            this.getView().setBusy(true);
                            var llave = {};
                            llave.NUMTP = sap.ui.getCore().byId("idPri").getSelectedItem().getKey();
                            llave.DE_DESCRIPCION = sap.ui.getCore().byId("idDes").getValue();
                            llave.DE_NUM_SERVICIO = sap.ui.getCore().byId("idNumero").getValue();
                            llave.CHAR1 = "";
                            llave.CHAR2 = "";
                            llave.FLAG1 = "";
                            llave.FLAG2 = "";
                            console.log(llave);
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();

                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token };

                            this.getView().setBusy(false);
                            dialog2.close();
                            /* $.ajax(this.varTableURL + "/" + this.varTableT_SERV_DETRACCION, { //HABILITAR
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    this.getView().setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente el servicio de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    this.getView().setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró el servicio de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            }); */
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
                },
                afterOpen: function () {
                    var selects = [
                        sap.ui.getCore().byId("idPri")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                }.bind(this),
            });
            dialog2.open();
        },
        editarDetraccion: function (evt) {

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var varNumReg = objeto.NUMTP;
            var varDesReg = objeto.NTBEZ;
            var varPriReg = objeto.SOCIEDAD;

            var dialog2 = new sap.m.Dialog({
                title: 'Editar Detracción',
                icon: "sap-icon://document-text",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Número : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNumero",
                            placeholder: "Ingrese número (2)...",
                            maxLength: 2,
                            value: varNumReg,
                            width: "70%",
                            editable: false,
                            liveChange: function (evt) {
                                var valor = evt.getSource();
                                var value = valor.getValue();
                                var valor2 = value.replace(/[^\d]/g, '');
                                valor.setValue(valor2);
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            value: varDesReg,
                            placeholder: "Ingrese descripción (200) ...",
                            maxLength: 200,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Sociedad : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idPri",
                            width: "70%",
                            value: varPriReg,
                            editable: true,
                            placeholder: "Ingrese sociedad (4) ...",
                            maxLength: 4,
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Actualizar',
                    icon: "sap-icon://edit",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idPri")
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
                            this.getView().setBusy(true);
                            var llave = {};
                            llave.NTBEZ = sap.ui.getCore().byId("idDes").getValue();
                            llave.SOCIEDAD = sap.ui.getCore().byId("idPri").getValue();
                            console.log(llave);
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();

                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token }

                            this.getView().setBusy(false);
                            dialog2.close();
                            /* $.ajax(this.varTableURL + "/" + this.varTableT_DETRACCION + "(NUMTP='" + varNumReg + "')", { //HABILITAR
                                type: 'PATCH',
                                data: oVectorJSON,
                                headers: oHeaders,
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    this.getView().setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se editó con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se editó correctamente la detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    this.getView().setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se editó la detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            }); */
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
        editarMatDetraccion: function (evt) {
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var varNumReg = objeto.NUMTP;
            var varDesReg = objeto.DE_DESCRIPCION;
            var varMatReg = objeto.DE_NUM_MATERIAL;

            var dialog2 = new sap.m.Dialog({
                title: 'Editar Material de detracción',
                icon: "sap-icon://course-program",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Número de material : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNumero",
                            placeholder: "Ingrese número (18)...",
                            maxLength: 18,
                            value: varMatReg,
                            width: "70%",
                            editable: false,
                            liveChange: function (evt) {
                                var valor = evt.getSource();
                                var value = valor.getValue();
                                var valor2 = value.replace(/[^\d]/g, '');
                                valor.setValue(valor2);
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            value: varDesReg,
                            placeholder: "Ingrese descripción (200) ...",
                            maxLength: 200,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "N° de detracción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idPri",
                            valueStateText: "Se requiere seleccionar un n° de detacción.",
                            placeholder: "Seleccione n° de detracción ...", // string
                            items: {
                                path: "/listDetraccion",
                                template: new sap.ui.core.Item({
                                    key: "{NUMTP}",
                                    text: "{NUMTP} - {NTBEZ}"
                                })
                            },
                            width: "70%"
                        })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Actualizar',
                    icon: "sap-icon://edit",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idPri")
                        ];
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            this.getView().setBusy(true);
                            var llave = {};
                            llave.DE_DESCRIPCION = sap.ui.getCore().byId("idDes").getValue();
                            llave.NUMTP = sap.ui.getCore().byId("idPri").getSelectedItem().getKey();
                            console.log(llave);
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();

                            var oVectorJSON = JSON.stringify(llave);
                            console.log(this.token);
                            var oHeaders = { 'X-CSRF-Token': this.token }

                            this.getView().setBusy(false);
                            dialog2.close();
                            /* $.ajax(this.varTableURL + "/" + this.varTableT_MAT_DETRACCION + "(DE_NUM_MATERIAL='" + varMatReg + "')", { //HABILITAR
                                type: 'PATCH',
                                data: oVectorJSON,
                                headers: oHeaders,
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    this.getView().setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se editó con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se editó correctamente la materia de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    this.getView().setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se editó la materia de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            }); */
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
                },
                afterOpen: function () {
                    var selects = [
                        sap.ui.getCore().byId("idPri")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                    if (parseInt(varNumReg.toString()) < 10) {
                        sap.ui.getCore().byId("idPri").setSelectedKey("0" + varNumReg);
                    } else {
                        sap.ui.getCore().byId("idPri").setSelectedKey(varNumReg);
                    }

                }.bind(this)
            });
            dialog2.open();
        },
        editarServDetraccion: function (evt) {

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var objeto = oContext.getObject();
            var varNumReg = objeto.NUMTP;
            var varDesReg = objeto.DE_DESCRIPCION;
            var varMatReg = objeto.DE_NUM_SERVICIO;

            //Begin I@MM-21/12/2021-Ticket-2021-999
            var selectedCheck03, selectedCheck04;
            if (objeto.FLAG2 === "X") {
                selectedCheck03 = true;
                selectedCheck04 = false;
            } else {
                selectedCheck03 = false;
                selectedCheck04 = true;
            }

            var checkBox03 = new sap.m.CheckBox({
                id: "idCheckBox03",
                text: "Activo",
                valueState: "Warning",
                selected: selectedCheck03,
                width: "200px",
                visible: false,
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox04").setSelected(true);
                    }
                }
            });
            var checkBox04 = new sap.m.CheckBox({
                id: "idCheckBox04",
                text: "No Activo",
                valueState: "Warning",
                selected: selectedCheck04,
                width: "auto",
                visible: false,
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(false);
                    } else {
                        sap.ui.getCore().byId("idCheckBox03").setSelected(true);
                    }
                }
            });
            //End I@MM-21/12/2021-Ticket-2021-999

            var dialog2 = new sap.m.Dialog({
                title: 'Editar Servicio de detracción',
                icon: "sap-icon://course-program",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Número de servicio : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNumero",
                            placeholder: "Ingrese número (18)...",
                            maxLength: 18,
                            value: varMatReg,
                            width: "70%",
                            editable: false,
                            liveChange: function (evt) {
                                var valor = evt.getSource();
                                var value = valor.getValue();
                                var valor2 = value.replace(/[^\d]/g, '');
                                valor.setValue(valor2);
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            value: varDesReg,
                            placeholder: "Ingrese descripción (200) ...",
                            maxLength: 200,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "N° de detracción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idPri",
                            valueStateText: "Se requiere seleccionar un n° de detacción.",
                            placeholder: "Seleccione n° de detracción ...", // string
                            items: {
                                path: "/listDetraccion",
                                template: new sap.ui.core.Item({
                                    key: "{NUMTP}",
                                    text: "{NUMTP} - {NTBEZ}"
                                })
                            },
                            width: "70%"
                        })
                        ]
                    }),
                    //Begin I@MM-21/12/2021-Ticket-2021-999
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        visible: false,
                        content: [new sap.m.Label({
                            text: "Sujeto a valor referencial : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            checkBox03,
                            checkBox04
                        ]
                    }),
                    //End I@MM-21/12/2021-Ticket-2021-999
                ],
                beginButton: new sap.m.Button({
                    text: 'Actualizar',
                    icon: "sap-icon://edit",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idPri")
                        ];
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            this.getView().setBusy(true);
                            var llave = {};
                            llave.DE_DESCRIPCION = sap.ui.getCore().byId("idDes").getValue();
                            llave.NUMTP = sap.ui.getCore().byId("idPri").getSelectedItem().getKey();
                            var box03 = checkBox03.getSelected();
                            if (box03) {
                                llave.FLAG2 = "X";
                            } else {
                                llave.FLAG2 = "";
                            }
                            console.log(llave);
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();

                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token }

                            this.getView().setBusy(false);
                            dialog2.close();
                            /* $.ajax(this.varTableURL + "/" + this.varTableT_SERV_DETRACCION + "(DE_NUM_SERVICIO='" + varMatReg + "')", { //HABILITAR
                                type: 'PATCH',
                                data: oVectorJSON,
                                headers: oHeaders,
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    this.getView().setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se editó con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se editó correctamente el servicio de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    this.getView().setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se editó el servicio de detracción " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            }); */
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
                },
                afterOpen: function () {
                    var selects = [
                        sap.ui.getCore().byId("idPri")
                    ];
                    var firstItem;
                    jQuery.each(selects, function (i, select) {
                        select.getBinding("items").refresh(true);
                        firstItem = select.getItems()[0];
                        select.setSelectedItem(firstItem, true);
                    });
                    if (parseInt(varNumReg.toString()) < 10) {
                        sap.ui.getCore().byId("idPri").setSelectedKey("0" + varNumReg);
                    } else {
                        sap.ui.getCore().byId("idPri").setSelectedKey(varNumReg);
                    }

                }.bind(this)
            });
            dialog2.open();
        },
        eliminarDetraccion: function (evt) {

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var varNumReg = objeto.NUMTP;
            var varDesReg = objeto.NTBEZ;

            var dialog2 = new sap.m.Dialog({
                title: 'Eliminar Detracción',
                icon: "sap-icon://factory",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "auto",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Desea eliminar la detracción " + varNumReg + " - " + varDesReg,
                            textAlign: "Center",
                            width: "100%"
                        })]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Eliminar',
                    icon: "sap-icon://delete",
                    press: function () {
                        this.getView().setBusy(true);

                        var oHeaders = { 'X-CSRF-Token': this.token }

                        this.getView().setBusy(false);
                        dialog2.close();
                        /* $.ajax(this.varTableURL + "/" + this.varTableT_DETRACCION + "(NUMTP='" + varNumReg + "')", { //HABILITAR
                            type: 'DELETE',
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                this.getView().setBusy(false);
                                dialog2.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente la detracción " + varNumReg + " - " + varDesReg + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            this.met_obtener_data();
                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                this.getView().setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se eliminó la detracción " + varDesReg + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();
                            }.bind(this)
                        }); */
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
        eliminarMatDetraccion: function (evt) {

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var varNumReg = objeto.DE_NUM_MATERIAL;
            var varDesReg = objeto.DE_DESCRIPCION;

            var dialog2 = new sap.m.Dialog({
                title: 'Eliminar Materia de detracción',
                icon: "sap-icon://factory",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "auto",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Desea eliminar la materia de detracción " + varNumReg + " - " + varDesReg,
                            textAlign: "Center",
                            width: "100%"
                        })]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Eliminar',
                    icon: "sap-icon://delete",
                    press: function () {
                        this.getView().setBusy(true);

                        var oHeaders = { 'X-CSRF-Token': this.token }

                        this.getView().setBusy(false);
                        dialog2.close();
                        /* $.ajax(this.varTableURL + "/" + this.varTableT_MAT_DETRACCION + "(DE_NUM_MATERIAL='" + varNumReg + "')", { //HABILITAR
                            type: 'DELETE',
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                this.getView().setBusy(false);
                                dialog2.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente la detracción " + varNumReg + " - " + varDesReg + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            this.met_obtener_data();
                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                this.getView().setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se eliminó la materia de detracción " + varDesReg + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();
                            }.bind(this)
                        }); */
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
        eliminarServDetraccion: function (evt) {

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var varNumReg = objeto.DE_NUM_SERVICIO;
            var varDesReg = objeto.DE_DESCRIPCION;

            var dialog2 = new sap.m.Dialog({
                title: 'Eliminar Servicio de detracción',
                icon: "sap-icon://factory",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "auto",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Desea eliminar el servicio de detracción " + varNumReg + " - " + varDesReg,
                            textAlign: "Center",
                            width: "100%"
                        })]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Eliminar',
                    icon: "sap-icon://delete",
                    press: function () {
                        this.getView().setBusy(true);

                        var oHeaders = { 'X-CSRF-Token': this.token }

                        this.getView().setBusy(false);
                        dialog2.close();
                        /* $.ajax(this.varTableURL + "/" + this.varTableT_SERV_DETRACCION + "(DE_NUM_SERVICIO='" + varNumReg + "')", { //HABILITAR
                            type: 'DELETE',
                            headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                this.getView().setBusy(false);
                                dialog2.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente la materia de detracción " + varNumReg + " - " + varDesReg + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            this.met_obtener_data();
                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                this.getView().setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se eliminó el servicio de detracción " + varDesReg + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();
                            }.bind(this)
                        }); */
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
        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
        },
        btnInicio: function () {
            this.getRouter().navTo("Vista_Menu_Principal");
            this.getView().byId("idChaeckAdministrador").setSelected(false);
            this.getView().byId("idChaeckEstandar").setSelected(false);
            this.getView().byId("idTxtRuc").setValue("");
        },

        formatTipoCheck1: function (tipo) {
            if (tipo === "ADMIN") {
                return true;
            } else {
                return false;
            }
        },
        formatNombreServicio: function (servicio) {
            if (servicio === "Validacion_CPE_SUNAT") {
                return "Validación CPE SUNAT";
            } else if (servicio === "Validacion_porcentaje_tolerancia") {
                return "Validación porcentaje de tolerancia";
            } else if (servicio === "Validacion_dias_habiles") {
                return "Validación dias hábiles";
            } else if (servicio === "Descarga_total_de_facturas") {
                return "Descarga total de facturas";
            } else if (servicio === "Validacion_reporte01") {
                return "Resumen de facturas registradas";
            } else if (servicio === "Validacion_reporte02") {
                return "Reporte de suministros/HES";
            } else if (servicio === "Validacion_dias_calendario") { //I@MM-16/12/2021-Ticket-2021-999
                return "Validación días calendario";
            } else if (servicio === "Cantidad_habiles_para_facturar") { //MM-20240207-MEJORA
                return "Cantidad hábiles para facturar";
            } else if (servicio === "Contacto_Comunicar") { //MM-20240207-MEJORA
                return "Comunicarte a";
            } else {
                return servicio;
            }
        },
        formatTipoCheck2: function (tipo) {
            if (tipo === "ESTAN") {
                return true;
            } else {
                return false;
            }
        },
        formatTipoCheck3: function (tipo) {
            if (tipo === "AVANZ") {
                return true;
            } else {
                return false;
            }
        },
        txtVisibleForm: function (check) {
            if (check !== null && check !== undefined && check !== "") {
                if (check === "x") {
                    return true;
                } else {
                    return false;
                }
            } else {
                return false;
            }
        },
        formatoEstadoSunatText: function (est) {
            if (est === "X") {
                return "Habilitado";
            } else {
                return "Inhabilitado";
            }
        },
        formatoEstadoSunatType: function (est) {
            if (est === "X") {
                return 8;
            } else {
                return 3;
            }
        },

        pressActualizarServicio: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var url = "" + this.varTableURL + "/";
            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
            if (objeto.SERVICIO === "Validacion_CPE_SUNAT") {
                var dialogA = new sap.m.Dialog({
                    title: "Mensaje de confirmación",
                    type: "Message",
                    state: "Success",
                    content: new sap.m.Text({
                        text: objeto.ESTADO === "X" ? "¿Está seguro de inhabilitar el servicio?." : "¿Está seguro de habilitar el servicio?."
                    }),
                    beginButton: new sap.m.Button({
                        text: "OK",
                        type: "Accept",
                        press: function () {
                            var llaveActualizar = {};
                            llaveActualizar.METHOD = "U";
                            llaveActualizar.TABLA = "T_VAL_SOC";
                            llaveActualizar.SOCIEDAD = objeto.SOCIEDAD;
                            llaveActualizar.VAL_SOC = "E1";
                            llaveActualizar.APLICA = objeto.ESTADO === "X" ? "" : "X";
                            console.log(llaveActualizar);

                            // PARAMETRO SOLO PARA ADMIN
                            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                            var oHeaders = { 'X-CSRF-Token': this.token };
                            new Promise((resolve, reject) => {
                                $.ajax('/dms/getAdminData.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                                    async: false,
                                    method: 'POST',
                                    headers: oHeaders,
                                    data: llaveActualizar ? JSON.stringify(llaveActualizar) : undefined,
                                    cache: false,
                                    success: function (data) {
                                        this.getView().setBusy(false);
                                        dialogA.close();
                                        this.met_obtener_data();
                                        var dialogB = new sap.m.Dialog({
                                            title: "Se editó con éxito",
                                            type: "Message",
                                            state: "Success",
                                            content: new sap.m.Text({
                                                text: "Se editó correctamente el servicio."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogB.close();
                                                }.bind(this)
                                            }),
                                            afterClose: function (response) {
                                                dialogB.destroy();
                                            }.bind(this)
                                        });
                                        dialogB.open();
                                    }.bind(this),
                                    error: function (data) {
                                        this.getView().setBusy(false);
                                        dialogA.close();
                                        var dialogB = new sap.m.Dialog({
                                            title: "Se ha generado un error",
                                            type: "Message",
                                            state: "Error",
                                            content: new sap.m.Text({
                                                text: "No se editó correctamente el servicio."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogB.close();
                                                }
                                            }),
                                            afterClose: function (response) {
                                                dialogB.destroy();
                                            }.bind(this)
                                        });
                                        dialogB.open();
                                    }.bind(this)
                                });
                            });
                        }.bind(this)
                    }),
                    endButton: new sap.m.Button({
                        icon: "sap-icon://cancel",
                        text: "Cancelar",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }
                    }),
                    afterClose: function (response) {
                        dialogA.destroy();
                    }.bind(this)
                });
                dialogA.open();
            } else if (objeto.SERVICIO === "Validacion_dias_habiles") {
                if (objeto.ESTADO === "X") {
                    var dialogA = new sap.m.Dialog({
                        title: "Mensaje de confirmación",
                        type: "Message",
                        state: "Success",
                        content: [
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Días hábiles : ",
                                    textAlign: "Right",
                                    width: "50%"
                                }),
                                new sap.m.Input({
                                    id: "idDias",
                                    value: objeto.CAMPO1,
                                    width: "50%",
                                    type: "Number",
                                    editable: true
                                })
                                ]
                            }),
                            new sap.m.Label({
                                text: " ",
                                textAlign: "Right",
                                width: "100%"
                            }),
                            new sap.m.ToolbarSpacer({}),
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Button({
                                    type: "Accept",
                                    text: "Actualizar días hábiles",
                                    icon: "sap-icon://refresh",
                                    visible: true,
                                    enabled: true,
                                    press: function () {
                                        var inputs = [
                                            sap.ui.getCore().byId("idDias")
                                        ];
                                        jQuery.each(inputs, function (i, input) {
                                            if (!input.getValue()) {
                                                input.setValueState("Error");
                                                input.setValueStateText("Campo Requerido");
                                            } else {
                                                input.setValueState("None");
                                            }
                                        });
                                        var afirmacion = true;
                                        jQuery.each(inputs, function (i, input) {
                                            if ("Error" === input.getValueState()) {
                                                afirmacion = false;
                                                return false;
                                            }
                                        });
                                        if (afirmacion) {
                                            if (sap.ui.getCore().byId("idDias").getValue() !== "0") {
                                                var llaveActualizar = {};
                                                llaveActualizar.CAMPO1 = sap.ui.getCore().byId("idDias").getValue();
                                                console.log(llaveActualizar);

                                                var oVectorJSON = JSON.stringify(llaveActualizar);
                                                var oHeaders = { 'X-CSRF-Token': this.token }

                                                dialogA.close();
                                                /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                                    type: 'PATCH',
                                                    data: oVectorJSON,
                                                    headers: oHeaders,
                                                    contentType: "application/json",
                                                    dataType: "json",
                                                    success: function (data) {
                                                        this.met_obtener_data();
                                                        dialogA.close();
                                                    }.bind(this),
                                                    error: function (data) {
                                                        this.met_obtener_data();
                                                        dialogA.close();
                                                    }.bind(this)
                                                }); */
                                            } else {
                                                var dialog55 = new sap.m.Dialog({
                                                    title: "Alerta",
                                                    type: "Message",
                                                    state: "Warning",
                                                    content: new sap.m.Text({
                                                        text: "Se requiere ingresar un valor diferente de 0."
                                                    }),
                                                    beginButton: new sap.m.Button({
                                                        text: "OK",
                                                        press: function () {
                                                            dialog55.close();
                                                            dialog55.destroy();
                                                        }
                                                    }),
                                                    afterClose: function () {
                                                        dialog55.destroy();
                                                    }
                                                });
                                                dialog55.open();
                                            }
                                        } else {
                                            var dialog55 = new sap.m.Dialog({
                                                title: "Alerta",
                                                type: "Message",
                                                state: "Warning",
                                                content: new sap.m.Text({
                                                    text: "Se requiere ingresar un valor numerico."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "OK",
                                                    press: function () {
                                                        dialog55.close();
                                                        dialog55.destroy();
                                                    }
                                                }),
                                                afterClose: function () {
                                                    dialog55.destroy();
                                                }
                                            });
                                            dialog55.open();
                                        }
                                    }.bind(this)
                                }),
                                new sap.m.ToolbarSpacer({}),
                                new sap.m.Button({
                                    type: "Accept",
                                    text: "Inhabilitar / Habilitar",
                                    icon: "sap-icon://accept",
                                    visible: true,
                                    press: function () {
                                        var llaveActualizar = {};
                                        llaveActualizar.ESTADO = "";
                                        console.log(llaveActualizar);

                                        var oVectorJSON = JSON.stringify(llaveActualizar);
                                        var oHeaders = { 'X-CSRF-Token': this.token }

                                        dialogA.close();
                                        /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                            type: 'PATCH',
                                            data: oVectorJSON,
                                            headers: oHeaders,
                                            contentType: "application/json",
                                            dataType: "json",
                                            success: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this),
                                            error: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }); */
                                    }.bind(this)
                                })
                                ]
                            })
                        ],
                        endButton: new sap.m.Button({
                            icon: "sap-icon://cancel",
                            text: "Cancelar",
                            type: "Accept",
                            press: function () {
                                dialogA.close();
                            }
                        }),
                        afterClose: function (response) {
                            dialogA.destroy();
                        }.bind(this)
                    });
                    dialogA.open();
                } else if (objeto.ESTADO === "") {
                    var dialogA = new sap.m.Dialog({
                        title: "Mensaje de confirmación",
                        type: "Message",
                        state: "Success",
                        content: [
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Días hábiles : ",
                                    textAlign: "Right",
                                    width: "50%"
                                }),
                                new sap.m.Input({
                                    id: "idUsuario",
                                    value: objeto.CAMPO1,
                                    width: "50%",
                                    editable: false
                                })
                                ]
                            }),
                            new sap.m.Label({
                                text: " ",
                                textAlign: "Right",
                                width: "100%"
                            }),
                            new sap.m.ToolbarSpacer({}),
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Button({
                                    type: "Accept",
                                    text: "Actualizar días hábiles",
                                    icon: "sap-icon://refresh",
                                    visible: true,
                                    enabled: false,
                                    press: function () { }.bind(this)
                                }),
                                new sap.m.ToolbarSpacer({}),
                                new sap.m.Button({
                                    type: "Accept",
                                    text: "Inhabilitar / Habilitar",
                                    icon: "sap-icon://accept",
                                    visible: true,
                                    press: function () {
                                        var llaveActualizar = {};
                                        llaveActualizar.ESTADO = "X";
                                        console.log(llaveActualizar);

                                        var oVectorJSON = JSON.stringify(llaveActualizar);
                                        var oHeaders = { 'X-CSRF-Token': this.token }

                                        dialogA.close();
                                        /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                            type: 'PATCH',
                                            data: oVectorJSON,
                                            headers: oHeaders,
                                            contentType: "application/json",
                                            dataType: "json",
                                            success: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this),
                                            error: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }); */
                                    }.bind(this)
                                })
                                ]
                            })
                        ],
                        endButton: new sap.m.Button({
                            icon: "sap-icon://cancel",
                            text: "Cancelar",
                            type: "Accept",
                            press: function () {
                                dialogA.close();
                            }
                        }),
                        afterClose: function (response) {
                            dialogA.destroy();
                        }.bind(this)
                    });
                    dialogA.open();
                }
            } else if (objeto.SERVICIO === "Validacion_porcentaje_tolerancia") {
                var dialogA = new sap.m.Dialog({
                    title: "Mensaje de confirmación",
                    type: "Message",
                    state: "Success",
                    content: [
                        new sap.m.Toolbar({
                            height: "auto",
                            width: "100%",
                            content: [
                                new sap.m.Label({
                                    text: "Porcentaje de tolerancia : ",
                                    textAlign: "Right",
                                    width: "50%"
                                }),
                                new sap.m.Input({
                                    id: "idTolerancia",
                                    value: objeto.CAMPO1,
                                    width: "50%",
                                    type: "Number",
                                    editable: false
                                })
                            ]
                        }),
                        new sap.m.Label({
                            text: "",
                            textAlign: "Right",
                            width: "100%"
                        }),
                        new sap.m.Text({
                            text: objeto.ESTADO === "X" ? "¿Está seguro de inhabilitar el servicio?." : "¿Está seguro de habilitar el servicio?."
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "OK",
                        type: "Accept",
                        press: function () {
                            var inputs = [
                                sap.ui.getCore().byId("idTolerancia")
                            ];
                            jQuery.each(inputs, function (i, input) {
                                if (!input.getValue()) {
                                    input.setValueState("Error");
                                    input.setValueStateText("Campo Requerido");
                                } else {
                                    input.setValueState("None");
                                }
                            });
                            var afirmacion = true;
                            jQuery.each(inputs, function (i, input) {
                                if ("Error" === input.getValueState()) {
                                    afirmacion = false;
                                    return false;
                                }
                            });
                            if (afirmacion) {
                                var llaveActualizar = {};
                                llaveActualizar.METHOD = "U";
                                llaveActualizar.TABLA = "T_VAL_SOC";
                                llaveActualizar.SOCIEDAD = objeto.SOCIEDAD;
                                llaveActualizar.VAL_SOC = "V1";
                                llaveActualizar.APLICA = objeto.ESTADO === "X" ? "" : "X";
                                console.log(llaveActualizar);

                                // PARAMETRO SOLO PARA ADMIN
                                let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                                let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                                var oHeaders = { 'X-CSRF-Token': this.token };
                                new Promise((resolve, reject) => {
                                    $.ajax('/dms/getAdminData.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                                        async: false,
                                        method: 'POST',
                                        headers: oHeaders,
                                        data: llaveActualizar ? JSON.stringify(llaveActualizar) : undefined,
                                        cache: false,
                                        success: function (data) {
                                            this.getView().setBusy(false);
                                            dialogA.close();
                                            this.met_obtener_data();
                                            var dialogB = new sap.m.Dialog({
                                                title: "Se editó con éxito",
                                                type: "Message",
                                                state: "Success",
                                                content: new sap.m.Text({
                                                    text: "Se editó correctamente el servicio."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "OK",
                                                    type: "Accept",
                                                    press: function () {
                                                        dialogB.close();
                                                    }.bind(this)
                                                }),
                                                afterClose: function (response) {
                                                    dialogB.destroy();
                                                }.bind(this)
                                            });
                                            dialogB.open();
                                        }.bind(this),
                                        error: function (data) {
                                            this.getView().setBusy(false);
                                            dialogA.close();
                                            var dialogB = new sap.m.Dialog({
                                                title: "Se ha generado un error",
                                                type: "Message",
                                                state: "Error",
                                                content: new sap.m.Text({
                                                    text: "No se editó correctamente el servicio."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "OK",
                                                    type: "Accept",
                                                    press: function () {
                                                        dialogB.close();
                                                    }
                                                }),
                                                afterClose: function (response) {
                                                    dialogB.destroy();
                                                }.bind(this)
                                            });
                                            dialogB.open();
                                        }.bind(this)
                                    });
                                });
                            } else {
                                var dialog55 = new sap.m.Dialog({
                                    title: "Alerta",
                                    type: "Message",
                                    state: "Warning",
                                    content: new sap.m.Text({
                                        text: "Se requiere ingresar un valor numerico."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        press: function () {
                                            dialog55.close();
                                            dialog55.destroy();
                                        }
                                    }),
                                    afterClose: function () {
                                        dialog55.destroy();
                                    }
                                });
                                dialog55.open();
                            }
                        }.bind(this)
                    }),
                    endButton: new sap.m.Button({
                        icon: "sap-icon://cancel",
                        text: "Cancelar",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }
                    }),
                    afterClose: function (response) {
                        dialogA.destroy();
                    }.bind(this)
                });
                dialogA.open();
            } else if (objeto.SERVICIO === "Validacion_dias_calendario") { //I@MM-16/12/2021-Ticket-2021-999
                if (objeto.ESTADO === "X") {
                    var dialogA = new sap.m.Dialog({
                        title: "Mensaje de confirmación",
                        type: "Message",
                        state: "Success",
                        content: [
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Días hábiles : ",
                                    textAlign: "Right",
                                    width: "50%"
                                }),
                                new sap.m.Input({
                                    id: "idDias",
                                    value: objeto.CAMPO1,
                                    width: "50%",
                                    type: "Number",
                                    editable: true
                                })
                                ]
                            }),
                            new sap.m.Label({
                                text: " ",
                                textAlign: "Right",
                                width: "100%"
                            }),
                            new sap.m.ToolbarSpacer({}),
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Button({
                                    type: "Accept",
                                    text: "Actualizar días hábiles",
                                    icon: "sap-icon://refresh",
                                    visible: true,
                                    enabled: true,
                                    press: function () {
                                        var inputs = [
                                            sap.ui.getCore().byId("idDias")
                                        ];
                                        jQuery.each(inputs, function (i, input) {
                                            if (!input.getValue()) {
                                                input.setValueState("Error");
                                                input.setValueStateText("Campo Requerido");
                                            } else {
                                                input.setValueState("None");
                                            }
                                        });
                                        var afirmacion = true;
                                        jQuery.each(inputs, function (i, input) {
                                            if ("Error" === input.getValueState()) {
                                                afirmacion = false;
                                                return false;
                                            }
                                        });
                                        if (afirmacion) {
                                            if (sap.ui.getCore().byId("idDias").getValue() !== "0") {
                                                var llaveActualizar = {};
                                                llaveActualizar.CAMPO1 = sap.ui.getCore().byId("idDias").getValue();
                                                console.log(llaveActualizar);

                                                var oVectorJSON = JSON.stringify(llaveActualizar);
                                                var oHeaders = { 'X-CSRF-Token': this.token }

                                                dialogA.close();
                                                /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                                    type: 'PATCH',
                                                    data: oVectorJSON,
                                                    headers: oHeaders,
                                                    contentType: "application/json",
                                                    dataType: "json",
                                                    success: function (data) {
                                                        this.met_obtener_data();
                                                        dialogA.close();
                                                    }.bind(this),
                                                    error: function (data) {
                                                        this.met_obtener_data();
                                                        dialogA.close();
                                                    }.bind(this)
                                                }); */
                                            } else {
                                                var dialog55 = new sap.m.Dialog({
                                                    title: "Alerta",
                                                    type: "Message",
                                                    state: "Warning",
                                                    content: new sap.m.Text({
                                                        text: "Se requiere ingresar un valor diferente de 0."
                                                    }),
                                                    beginButton: new sap.m.Button({
                                                        text: "OK",
                                                        press: function () {
                                                            dialog55.close();
                                                            dialog55.destroy();
                                                        }
                                                    }),
                                                    afterClose: function () {
                                                        dialog55.destroy();
                                                    }
                                                });
                                                dialog55.open();
                                            }
                                        } else {
                                            var dialog55 = new sap.m.Dialog({
                                                title: "Alerta",
                                                type: "Message",
                                                state: "Warning",
                                                content: new sap.m.Text({
                                                    text: "Se requiere ingresar un valor numerico."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "OK",
                                                    press: function () {
                                                        dialog55.close();
                                                        dialog55.destroy();
                                                    }
                                                }),
                                                afterClose: function () {
                                                    dialog55.destroy();
                                                }
                                            });
                                            dialog55.open();
                                        }
                                    }.bind(this)
                                }),
                                new sap.m.ToolbarSpacer({}),
                                new sap.m.Button({
                                    type: "Accept",
                                    text: "Inhabilitar / Habilitar",
                                    icon: "sap-icon://accept",
                                    visible: true,
                                    press: function () {
                                        var llaveActualizar = {};
                                        llaveActualizar.ESTADO = "";
                                        console.log(llaveActualizar);

                                        var oVectorJSON = JSON.stringify(llaveActualizar);
                                        var oHeaders = { 'X-CSRF-Token': this.token }

                                        dialogA.close();
                                        /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                            type: 'PATCH',
                                            data: oVectorJSON,
                                            headers: oHeaders,
                                            contentType: "application/json",
                                            dataType: "json",
                                            success: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this),
                                            error: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }); */
                                    }.bind(this)
                                })
                                ]
                            })
                        ],
                        endButton: new sap.m.Button({
                            icon: "sap-icon://cancel",
                            text: "Cancelar",
                            type: "Accept",
                            press: function () {
                                dialogA.close();
                            }
                        }),
                        afterClose: function (response) {
                            dialogA.destroy();
                        }.bind(this)
                    });
                    dialogA.open();
                } else if (objeto.ESTADO === "") {
                    var dialogA = new sap.m.Dialog({
                        title: "Mensaje de confirmación",
                        type: "Message",
                        state: "Success",
                        content: [
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Label({
                                    text: "Días hábiles : ",
                                    textAlign: "Right",
                                    width: "50%"
                                }),
                                new sap.m.Input({
                                    id: "idUsuario",
                                    value: objeto.CAMPO1,
                                    width: "50%",
                                    editable: false
                                })
                                ]
                            }),
                            new sap.m.Label({
                                text: " ",
                                textAlign: "Right",
                                width: "100%"
                            }),
                            new sap.m.ToolbarSpacer({}),
                            new sap.m.Toolbar({
                                height: "auto",
                                width: "100%",
                                content: [new sap.m.Button({
                                    type: "Accept",
                                    text: "Actualizar días hábiles",
                                    icon: "sap-icon://refresh",
                                    visible: true,
                                    enabled: false,
                                    press: function () { }.bind(this)
                                }),
                                new sap.m.ToolbarSpacer({}),
                                new sap.m.Button({
                                    type: "Accept",
                                    text: "Inhabilitar / Habilitar",
                                    icon: "sap-icon://accept",
                                    visible: true,
                                    press: function () {
                                        var llaveActualizar = {};
                                        llaveActualizar.ESTADO = "X";
                                        console.log(llaveActualizar);

                                        var oVectorJSON = JSON.stringify(llaveActualizar);
                                        var oHeaders = { 'X-CSRF-Token': this.token }

                                        dialogA.close();
                                        /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                            type: 'PATCH',
                                            data: oVectorJSON,
                                            headers: oHeaders,
                                            contentType: "application/json",
                                            dataType: "json",
                                            success: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this),
                                            error: function (data) {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }); */
                                    }.bind(this)
                                })
                                ]
                            })
                        ],
                        endButton: new sap.m.Button({
                            icon: "sap-icon://cancel",
                            text: "Cancelar",
                            type: "Accept",
                            press: function () {
                                dialogA.close();
                            }
                        }),
                        afterClose: function (response) {
                            dialogA.destroy();
                        }.bind(this)
                    });
                    dialogA.open();
                }
            } else if (objeto.SERVICIO === "Descarga_total_de_facturas") {
                /* this.btnDescargarFacturasTotal(); */
            } else if (objeto.SERVICIO === "Validacion_reporte01" || objeto.SERVICIO === "Validacion_reporte02") {
                var dialogA = new sap.m.Dialog({
                    title: "Mensaje de confirmación",
                    type: "Message",
                    state: "Success",
                    content: [
                        new sap.m.Toolbar({
                            height: "auto",
                            width: "100%",
                            content: [new sap.m.Label({
                                text: "Cantidad de dias por defecto: ",
                                textAlign: "Right",
                                width: "55%"
                            }),
                            new sap.m.Input({
                                id: "idTolerancia",
                                value: objeto.CAMPO1,
                                width: "45%",
                                type: "Number",
                                editable: true
                            })
                            ]
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Actualizar",
                        type: "Accept",
                        press: function () {
                            var inputs = [
                                sap.ui.getCore().byId("idTolerancia")
                            ];
                            jQuery.each(inputs, function (i, input) {
                                if (!input.getValue()) {
                                    input.setValueState("Error");
                                    input.setValueStateText("Campo Requerido");
                                } else {
                                    input.setValueState("None");
                                }
                            });
                            var afirmacion = true;
                            jQuery.each(inputs, function (i, input) {
                                if ("Error" === input.getValueState()) {
                                    afirmacion = false;
                                    return false;
                                }
                            });
                            if (afirmacion) {
                                var llaveActualizar = {};
                                llaveActualizar.CAMPO1 = sap.ui.getCore().byId("idTolerancia").getValue();
                                console.log(llaveActualizar);

                                var oVectorJSON = JSON.stringify(llaveActualizar);
                                var oHeaders = { 'X-CSRF-Token': this.token }

                                dialogA.close();
                                /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                    type: 'PATCH',
                                    data: oVectorJSON,
                                    headers: oHeaders,
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        this.met_obtener_data();
                                        dialogA.close();
                                    }.bind(this),
                                    error: function (data) {
                                        this.met_obtener_data();
                                        dialogA.close();
                                    }.bind(this)
                                }); */
                            } else {
                                var dialog55 = new sap.m.Dialog({
                                    title: "Alerta",
                                    type: "Message",
                                    state: "Warning",
                                    content: new sap.m.Text({
                                        text: "Se requiere ingresar un valor numerico."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        press: function () {
                                            dialog55.close();
                                            dialog55.destroy();
                                        }
                                    }),
                                    afterClose: function () {
                                        dialog55.destroy();
                                    }
                                });
                                dialog55.open();
                            }
                        }.bind(this)
                    }),
                    endButton: new sap.m.Button({
                        icon: "sap-icon://cancel",
                        text: "Cancelar",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }
                    }),
                    afterClose: function (response) {
                        dialogA.destroy();
                    }.bind(this)
                });
                dialogA.open();
            } else if (objeto.SERVICIO === "Contacto_Comunicar") {
                var dialogA = new sap.m.Dialog({
                    title: "Mensaje de confirmación",
                    type: "Message",
                    state: "Success",
                    contentWidth: "500px",
                    content: [
                        new sap.m.Toolbar({
                            height: "auto",
                            width: "100%",
                            content: [new sap.m.Label({
                                text: "Comunicarte a: ",
                                textAlign: "Right",
                                width: "55%"
                            }),
                            new sap.m.Input({
                                id: "idTolerancia",
                                value: objeto.CAMPO1,
                                width: "45%",
                                editable: true
                            })
                            ]
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Actualizar",
                        type: "Accept",
                        press: function () {
                            var inputs = [
                                sap.ui.getCore().byId("idTolerancia")
                            ];
                            jQuery.each(inputs, function (i, input) {
                                if (!input.getValue()) {
                                    input.setValueState("Error");
                                    input.setValueStateText("Campo Requerido");
                                } else {
                                    input.setValueState("None");
                                }
                            });
                            var afirmacion = true;
                            jQuery.each(inputs, function (i, input) {
                                if ("Error" === input.getValueState()) {
                                    afirmacion = false;
                                    return false;
                                }
                            });
                            if (afirmacion) {
                                var llaveActualizar = {};
                                llaveActualizar.CAMPO1 = sap.ui.getCore().byId("idTolerancia").getValue();
                                console.log(llaveActualizar);

                                var oVectorJSON = JSON.stringify(llaveActualizar);
                                var oHeaders = { 'X-CSRF-Token': this.token }

                                dialogA.close();
                                /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                    type: 'PATCH',
                                    data: oVectorJSON,
                                    headers: oHeaders,
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        this.met_obtener_data();
                                        dialogA.close();
                                    }.bind(this),
                                    error: function (data) {
                                        this.met_obtener_data();
                                        dialogA.close();
                                    }.bind(this)
                                }); */
                            } else {
                                var dialog55 = new sap.m.Dialog({
                                    title: "Alerta",
                                    type: "Message",
                                    state: "Warning",
                                    content: new sap.m.Text({
                                        text: "Se requiere ingresar un valor."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        press: function () {
                                            dialog55.close();
                                            dialog55.destroy();
                                        }
                                    }),
                                    afterClose: function () {
                                        dialog55.destroy();
                                    }
                                });
                                dialog55.open();
                            }
                        }.bind(this)
                    }),
                    endButton: new sap.m.Button({
                        icon: "sap-icon://cancel",
                        text: "Cancelar",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }
                    }),
                    afterClose: function (response) {
                        dialogA.destroy();
                    }.bind(this)
                });
                dialogA.open();
            } else if (objeto.SERVICIO === "Cantidad_habiles_para_facturar") { //MM-20240207-MEJORA
                var dialogA = new sap.m.Dialog({
                    title: "Mensaje de confirmación",
                    type: "Message",
                    state: "Success",
                    content: [
                        new sap.m.Toolbar({
                            height: "auto",
                            width: "100%",
                            content: [new sap.m.Label({
                                text: "Cantidad de dias para facturar: ",
                                textAlign: "Right",
                                width: "55%"
                            }),
                            new sap.m.Input({
                                id: "idTolerancia",
                                value: objeto.CAMPO1,
                                width: "45%",
                                type: "Number",
                                editable: true
                            })
                            ]
                        })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Actualizar",
                        type: "Accept",
                        press: function () {
                            var inputs = [
                                sap.ui.getCore().byId("idTolerancia")
                            ];
                            jQuery.each(inputs, function (i, input) {
                                if (!input.getValue()) {
                                    input.setValueState("Error");
                                    input.setValueStateText("Campo Requerido");
                                } else {
                                    input.setValueState("None");
                                }
                            });
                            var afirmacion = true;
                            jQuery.each(inputs, function (i, input) {
                                if ("Error" === input.getValueState()) {
                                    afirmacion = false;
                                    return false;
                                }
                            });
                            if (afirmacion) {
                                var llaveActualizar = {};
                                llaveActualizar.CAMPO1 = sap.ui.getCore().byId("idTolerancia").getValue();
                                console.log(llaveActualizar);

                                var oVectorJSON = JSON.stringify(llaveActualizar);
                                var oHeaders = { 'X-CSRF-Token': this.token }

                                dialogA.close();
                                /* $.ajax(this.varTableURL + "/" + this.varTableT_SERVICIOS + "(SERVICIO='" + objeto.SERVICIO + "')", { //HABILITAR
                                    type: 'PATCH',
                                    data: oVectorJSON,
                                    headers: oHeaders,
                                    contentType: "application/json",
                                    dataType: "json",
                                    success: function (data) {
                                        this.met_obtener_data();
                                        dialogA.close();
                                    }.bind(this),
                                    error: function (data) {
                                        this.met_obtener_data();
                                        dialogA.close();
                                    }.bind(this)
                                }); */
                            } else {
                                var dialog55 = new sap.m.Dialog({
                                    title: "Alerta",
                                    type: "Message",
                                    state: "Warning",
                                    content: new sap.m.Text({
                                        text: "Se requiere ingresar un valor numerico."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        press: function () {
                                            dialog55.close();
                                            dialog55.destroy();
                                        }
                                    }),
                                    afterClose: function () {
                                        dialog55.destroy();
                                    }
                                });
                                dialog55.open();
                            }
                        }.bind(this)
                    }),
                    endButton: new sap.m.Button({
                        icon: "sap-icon://cancel",
                        text: "Cancelar",
                        type: "Accept",
                        press: function () {
                            dialogA.close();
                        }
                    }),
                    afterClose: function (response) {
                        dialogA.destroy();
                    }.bind(this)
                });
                dialogA.open();
            }
        },

        editarUsuario: function (evt) {

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            console.log(objeto);

            var selectedCheck01, selectedCheck02;
            if (objeto.AUTORIZACION === "ADMIN") {
                selectedCheck01 = true;
                selectedCheck02 = false;
            } else if (objeto.AUTORIZACION === "ESTAN") {
                selectedCheck01 = false;
                selectedCheck02 = true;
            } else {
                selectedCheck01 = false;
                selectedCheck02 = false;
            }

            var checkBox01 = new sap.m.CheckBox({
                id: "idCheckBox01",
                text: "Administrador",
                valueState: "Warning",
                selected: selectedCheck01,
                width: "200px",
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    var checkBox02 = sap.ui.getCore().byId("idCheckBox02").getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox02").setSelected(false);
                    } else {
                        if (!checkBox02) {
                            sap.ui.getCore().byId("idCheckBox01").setSelected(true);
                        }
                    }
                }
            });
            var checkBox02 = new sap.m.CheckBox({
                id: "idCheckBox02",
                text: "Estándar",
                valueState: "Warning",
                selected: selectedCheck02,
                width: "auto",
                select: function (evt) {
                    var key = evt.getSource().getSelected();
                    var checkBox01 = sap.ui.getCore().byId("idCheckBox01").getSelected();
                    if (key) {
                        sap.ui.getCore().byId("idCheckBox01").setSelected(false);
                    } else {
                        if (!checkBox01) {
                            sap.ui.getCore().byId("idCheckBox02").setSelected(true);
                        }
                    }
                }
            });

            var dialog2 = new sap.m.Dialog({
                title: 'Editar usuario',
                icon: "sap-icon://user-edit",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "750px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Usuario : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idUsuario",
                            value: objeto.US_USUARIO,
                            width: "70%",
                            editable: false
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Autorización : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            checkBox01,
                            checkBox02
                        ]
                    }),
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var dialogD = new sap.m.Dialog({
                            title: "Mensaje de confirmación",
                            type: "Message",
                            state: "Information",
                            content: new sap.m.Text({
                                text: "Seguró que desea actualizar el usuario " + objeto.US_USUARIO + "."
                            }),
                            beginButton: new sap.m.Button({
                                text: "Sí",
                                type: "Accept",
                                press: function () {
                                    this.getView().setBusy(true);

                                    var oThis = this;
                                    var oModel = oThis.getView().getModel("myParam");

                                    let o_autorizacion = "";
                                    var box01 = checkBox01.getSelected();
                                    var box02 = checkBox02.getSelected();
                                    if (box01) {
                                        o_autorizacion = "GADM";
                                    } else if (box02) {
                                        o_autorizacion = "GPRO";
                                    }

                                    let oEnvOdata = {
                                        "METHOD": "U",
                                        "TABLA": "T_USER",
                                        "SOCIEDAD": objeto.SOCIEDAD,
                                        "ID_USR": objeto.ID_USR,
                                        "GPO_AUT": o_autorizacion
                                    }
                                    console.log(oEnvOdata);

                                    // PARAMETRO SOLO PARA ADMIN
                                    let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                                    let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                                    var oHeaders = { 'X-CSRF-Token': this.token };
                                    new Promise((resolve, reject) => {
                                        $.ajax('/dms/getAdminData.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                                            async: false,
                                            method: 'POST',
                                            headers: oHeaders,
                                            data: oEnvOdata ? JSON.stringify(oEnvOdata) : undefined,
                                            cache: false,
                                            success: function (response) {
                                                console.log("AJAX SUCCESS");
                                                this.getView().setBusy(false);
                                                dialog2.close();
                                                dialogD.close();
                                                var dialog = new sap.m.Dialog({
                                                    title: "Mensaje de Exito",
                                                    type: "Message",
                                                    state: "Success",
                                                    icon: "sap-icon://accept",
                                                    content: new sap.m.Text({
                                                        text: "Se actualizó correctamente el usuario " + objeto.US_USUARIO + "."
                                                    }),
                                                    beginButton: new sap.m.Button({
                                                        text: "Aceptar",
                                                        press: function () {
                                                            dialog.close();
                                                            this.met_obtener_data();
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
                                                this.getView().setBusy(false);
                                                dialog2.close();
                                                dialogD.close();
                                                var dialog = new sap.m.Dialog({
                                                    title: "Mensaje de Error",
                                                    type: "Message",
                                                    state: "Error",
                                                    icon: "sap-icon://accept",
                                                    content: new sap.m.Text({
                                                        text: "No se actualizó correctamente el usuario " + objeto.US_USUARIO + "."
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
                                    /* $.ajax(this.varTableURL + "/" + this.varTableT_USER + "(US_USUARIO='" + objeto.US_USUARIO + "')", { //HABILITAR
                                        type: 'PATCH',
                                        data: oVectorJSON,
                                        headers: oHeaders,
                                        contentType: "application/json",
                                        dataType: "json",
                                        success: function (data) {
                                            this.getView().setBusy(false);
                                            dialog2.close();
                                            dialogD.close();
                                            var dialogA = new sap.m.Dialog({
                                                title: "Se actualizó con éxito",
                                                type: "Message",
                                                state: "Success",
                                                content: new sap.m.Text({
                                                    text: "Se actualizó correctamente el usuario " + objeto.US_USUARIO + "."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "OK",
                                                    type: "Accept",
                                                    press: function () {
                                                        this.met_obtener_data();
                                                        dialogA.close();
                                                    }.bind(this)
                                                }),
                                                afterClose: function (response) {
                                                    dialogA.destroy();
                                                }.bind(this)
                                            });
                                            dialogA.open();
                                        }.bind(this),
                                        error: function (data) {
                                            this.getView().setBusy(false);
                                            var dialogA = new sap.m.Dialog({
                                                title: "Se ha generado un error",
                                                type: "Message",
                                                state: "Error",
                                                content: new sap.m.Text({
                                                    text: "No se actualizó correctamente el usuario " + objeto.US_USUARIO + "."
                                                }),
                                                beginButton: new sap.m.Button({
                                                    text: "OK",
                                                    type: "Accept",
                                                    press: function () {
                                                        dialogA.close();
                                                    }
                                                }),
                                                afterClose: function (response) {
                                                    dialogA.destroy();
                                                }.bind(this)
                                            });
                                            dialogA.open();
                                            dialogD.close();
                                        }.bind(this)
                                    }); */
                                }.bind(this)
                            }),
                            endButton: new sap.m.Button({
                                text: "No",
                                type: "Accept",
                                press: function () {
                                    dialogD.close();
                                }
                            }),
                            afterClose: function (response) {
                                dialogD.destroy();
                            }.bind(this)
                        });
                        dialogD.open();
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

        funcionAdministrador: function () {
            var filter;
            var filters1 = [];
            var filters2 = [];
            var filtersT = [];
            this.getView().byId("idChaeckEstandar").setSelected(false);
            this.getView().byId("idChaeckAvanzado").setSelected(false);
            this.getView().byId("idTxtRuc").setValue("");
            var varRuc = this.getView().byId("idTxtRuc").getValue();
            var varSelectCheck = this.getView().byId("idChaeckAdministrador").getSelected();
            if (varSelectCheck === true) {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.Contains, varRuc);
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
                filter = new sap.ui.model.Filter("AUTORIZACION", sap.ui.model.FilterOperator.EQ, "ADMIN");
                filters2.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters2, false));
            } else {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.Contains, varRuc);
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
            }
            var list = this.getView().byId("idTableUser");
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },
        funcionEstandar: function () {
            var filter;
            var filters1 = [];
            var filters2 = [];
            var filtersT = [];
            this.getView().byId("idChaeckAdministrador").setSelected(false);
            this.getView().byId("idChaeckAvanzado").setSelected(false);
            this.getView().byId("idTxtRuc").setValue("");
            var varRuc = this.getView().byId("idTxtRuc").getValue();
            var varSelectCheck = this.getView().byId("idChaeckEstandar").getSelected();
            if (varSelectCheck === true) {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.Contains, varRuc);
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
                filter = new sap.ui.model.Filter("AUTORIZACION", sap.ui.model.FilterOperator.EQ, "ESTAN");
                filters2.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters2, false));
            } else {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.Contains, varRuc);
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
            }
            var list = this.getView().byId("idTableUser");
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },
        funcionAvanzado: function () {
            var filter;
            var filters1 = [];
            var filters2 = [];
            var filtersT = [];
            this.getView().byId("idChaeckAdministrador").setSelected(false);
            this.getView().byId("idChaeckEstandar").setSelected(false);
            this.getView().byId("idTxtRuc").setValue("");
            var varRuc = this.getView().byId("idTxtRuc").getValue();
            var varSelectCheck = this.getView().byId("idChaeckAvanzado").getSelected();
            if (varSelectCheck === true) {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.Contains, varRuc);
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
                filter = new sap.ui.model.Filter("AUTORIZACION", sap.ui.model.FilterOperator.EQ, "AVANZ");
                filters2.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters2, false));
            } else {
                filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.Contains, varRuc);
                filters1.push(filter);
                filtersT.push(new sap.ui.model.Filter(filters1, false));
            }
            var list = this.getView().byId("idTableUser");
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },
        btnBuscarRuc: function () {
            var filter;
            var filters1 = [];
            var filtersT = [];
            this.getView().byId("idChaeckEstandar").setSelected(false);
            this.getView().byId("idChaeckAdministrador").setSelected(false);
            var varRuc = this.getView().byId("idTxtRuc").getValue();
            filter = new sap.ui.model.Filter("US_USUARIO", sap.ui.model.FilterOperator.Contains, varRuc);
            filters1.push(filter);
            filtersT.push(new sap.ui.model.Filter(filters1, false));
            var list = this.getView().byId("idTableUser");
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },
        onPressCrearEmpresa: function (evt) {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var oComboBox1 = new sap.m.ComboBox({
                id: "idPas",
                valueStateText: "Se requiere seleccionar un país.",
                placeholder: "Seleccione país ...",
                items: {
                    path: "myParam>/listPaises",
                    template: new sap.ui.core.Item({
                        key: "{myParam>ID_PAIS}",
                        text: "{myParam>DESC_PAIS}"
                    })
                },
                width: "70%"
            });

            var dialog2 = new sap.m.Dialog({
                title: 'Crear Empresa',
                icon: "sap-icon://factory",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "RUC Empresa : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idRuc",
                            placeholder: "Ingrese RUC Empresa (11) ...",
                            maxLength: 11,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (100) ...",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Sociedad : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idSoc",
                            placeholder: "Ingrese Sociedad (4) ...",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "País : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            oComboBox1
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idRuc"),
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idSoc")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idPas")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        if (canContinue) {

                            this.getView().setBusy(true);

                            var llave = {};
                            llave.METHOD = "C";
                            llave.TABLA = "T_SOC";
                            llave.NIF_EM = sap.ui.getCore().byId("idRuc").getValue();
                            llave.DES_EM = sap.ui.getCore().byId("idDes").getValue();
                            llave.SOCIEDAD = sap.ui.getCore().byId("idSoc").getValue();
                            llave.ID_PAIS = sap.ui.getCore().byId("idPas").getSelectedItem().getKey();
                            console.log(llave);

                            // PARAMETRO SOLO PARA ADMIN
                            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                            var oHeaders = { 'X-CSRF-Token': this.token };
                            new Promise((resolve, reject) => {
                                $.ajax('/dms/getAdminData.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                                    async: false,
                                    method: 'POST',
                                    headers: oHeaders,
                                    data: llave ? JSON.stringify(llave) : undefined,
                                    cache: false,
                                    success: function (data) {
                                        this.getView().setBusy(false);
                                        dialog2.close();
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se registró con éxito",
                                            type: "Message",
                                            state: "Success",
                                            content: new sap.m.Text({
                                                text: "Se ingresó correctamente la sociedad."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    this.met_obtener_data();
                                                    dialogA.close();
                                                }.bind(this)
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)
                                        });
                                        dialogA.open();
                                    }.bind(this),
                                    error: function (data) {
                                        this.getView().setBusy(false);
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se ha generado un error",
                                            type: "Message",
                                            state: "Error",
                                            content: new sap.m.Text({
                                                text: "No se registró correctamente la sociedad."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogA.close();
                                                }
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)
                                        });
                                        dialogA.open();
                                    }.bind(this)
                                });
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

            oComboBox1.setModel(oModel, "myParam");
        },
        editarEmpresa: function (evt) {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var oComboBox1 = new sap.m.ComboBox({
                id: "idPas",
                valueStateText: "Se requiere seleccionar un país.",
                placeholder: "Seleccione país ...",
                items: {
                    path: "myParam>/listPaises",
                    template: new sap.ui.core.Item({
                        key: "{myParam>ID_PAIS}",
                        text: "{myParam>DESC_PAIS}"
                    })
                },
                width: "70%"
            });

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();

            var varRucReg = objeto.RUC_EM;
            var varDesReg = objeto.DES_EM;
            var varSocReg = objeto.SOC_EM;

            var dialog2 = new sap.m.Dialog({
                title: 'Editar Empresa',
                icon: "sap-icon://factory",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Sociedad : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idSoc",
                            placeholder: "Ingrese Sociedad (4) ...",
                            value: varSocReg,
                            maxLength: 100,
                            width: "70%",
                            editable: false
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "RUC Empresa : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idRuc",
                            placeholder: "Ingrese RUC proveedor (11) ...",
                            value: varRucReg,
                            maxLength: 11,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idDes",
                            placeholder: "Ingrese descripción (100) ...",
                            value: varDesReg,
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "País : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                            oComboBox1
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Actualizar',
                    icon: "sap-icon://edit",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idRuc"),
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idSoc")
                        ];
                        var selects = [
                            sap.ui.getCore().byId("idPas")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        jQuery.each(selects, function (i, select) {
                            if (!select.getSelectedItem()) {
                                select.setValueState("Error");
                                canContinue = false;
                            } else {
                                select.setValueState("None");
                            }
                        });
                        if (canContinue) {

                            this.getView().setBusy(true);

                            var llave = {};
                            llave.METHOD = "U";
                            llave.TABLA = "T_SOC";
                            llave.NIF_EM = sap.ui.getCore().byId("idRuc").getValue();
                            llave.DES_EM = sap.ui.getCore().byId("idDes").getValue();
                            llave.SOCIEDAD = sap.ui.getCore().byId("idSoc").getValue();
                            llave.ID_PAIS = sap.ui.getCore().byId("idPas").getSelectedItem().getKey();
                            console.log(llave);

                            // PARAMETRO SOLO PARA ADMIN
                            let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                            let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                            var oHeaders = { 'X-CSRF-Token': this.token };
                            new Promise((resolve, reject) => {
                                $.ajax('/dms/getAdminData.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                                    async: false,
                                    method: 'POST',
                                    headers: oHeaders,
                                    data: llave ? JSON.stringify(llave) : undefined,
                                    cache: false,
                                    success: function (data) {
                                        this.getView().setBusy(false);
                                        dialog2.close();
                                        this.met_obtener_data();
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se editó con éxito",
                                            type: "Message",
                                            state: "Success",
                                            content: new sap.m.Text({
                                                text: "Se editó correctamente la sociedad."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogA.close();
                                                }.bind(this)
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)
                                        });
                                        dialogA.open();
                                    }.bind(this),
                                    error: function (data) {
                                        this.getView().setBusy(false);
                                        dialog2.close();
                                        var dialogA = new sap.m.Dialog({
                                            title: "Se ha generado un error",
                                            type: "Message",
                                            state: "Error",
                                            content: new sap.m.Text({
                                                text: "No se editó correctamente la sociedad."
                                            }),
                                            beginButton: new sap.m.Button({
                                                text: "OK",
                                                type: "Accept",
                                                press: function () {
                                                    dialogA.close();
                                                }
                                            }),
                                            afterClose: function (response) {
                                                dialogA.destroy();
                                            }.bind(this)
                                        });
                                        dialogA.open();
                                    }.bind(this)
                                });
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

            oComboBox1.setModel(oModel, "myParam");

            var o_lista_pais = oModel.getProperty("/listPaises");
            for (var k = 0; k < o_lista_pais.length; k++) {
                if (o_lista_pais[k].ID_PAIS === objeto.ID_PAIS) {
                    var comboDetra = sap.ui.getCore().byId("idPas");
                    var firstItem = comboDetra.getItems()[k];
                    comboDetra.setSelectedItem(firstItem, true);
                }
            }
        },
        eliminarEmpresa: function (evt) {

            var oThis = this;
            var oModel = oThis.getView().getModel("myParam");

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var varRucReg = objeto.RUC_EM;
            var varDesReg = objeto.DES_EM;

            var dialog2 = new sap.m.Dialog({
                title: 'Eliminar Empresa',
                icon: "sap-icon://factory",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "auto",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Desea eliminar la empresa " + varRucReg + " - " + varDesReg,
                            textAlign: "Center",
                            width: "100%"
                        })]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: 'Eliminar',
                    icon: "sap-icon://delete",
                    press: function () {

                        this.getView().setBusy(true);

                        var llave = {};
                        llave.METHOD = "D";
                        llave.TABLA = "T_SOC";
                        llave.SOCIEDAD = objeto.SOC_EM;
                        console.log(llave);

                        // PARAMETRO SOLO PARA ADMIN
                        let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
                        let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

                        var oHeaders = { 'X-CSRF-Token': this.token };
                        new Promise((resolve, reject) => {
                            $.ajax('/dms/getAdminData.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, { //MM-AJUSTES-20250603
                                async: false,
                                method: 'POST',
                                headers: oHeaders,
                                data: llave ? JSON.stringify(llave) : undefined,
                                cache: false,
                                success: function (data) {
                                    this.getView().setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se eliminó con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se eliminó correctamente el proveedor " + varRucReg + " - " + varDesReg + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.met_obtener_data();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    this.getView().setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se eliminó el proveedor " + varRucReg + " - " + varDesReg + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        });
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
        handleLiveChange: function (tabla, oEvent) {
            var newValue = oEvent.getParameter("value");
            var filter;
            var filters1 = [];
            var filtersT = [];
            filter = new sap.ui.model.Filter("RUC_EM", sap.ui.model.FilterOperator.Contains, newValue);
            filters1.push(filter);
            filtersT.push(new sap.ui.model.Filter(filters1, false));
            var list = this.getView().byId(tabla);
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },

        handleLiveChange2: function (tabla, oEvent) {
            var newValue = oEvent.getParameter("value");
            var filter;
            var filters1 = [];
            var filtersT = [];
            filter = new sap.ui.model.Filter("NUMTP", sap.ui.model.FilterOperator.Contains, newValue);
            filters1.push(filter);
            filtersT.push(new sap.ui.model.Filter(filters1, false));
            var list = this.getView().byId(tabla);
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },

        handleLiveChange3: function (tabla, oEvent) {
            var newValue = oEvent.getParameter("value");
            var filter;
            var filters1 = [];
            var filtersT = [];
            filter = new sap.ui.model.Filter("DE_NUM_MATERIAL", sap.ui.model.FilterOperator.Contains, newValue);
            filters1.push(filter);
            filtersT.push(new sap.ui.model.Filter(filters1, false));
            var list = this.getView().byId(tabla);
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
        },

        handleLiveChange5: function (tabla, oEvent) {
            var newValue = oEvent.getParameter("value");
            var filter;
            var filters1 = [];
            var filtersT = [];
            filter = new sap.ui.model.Filter("DE_NUM_SERVICIO", sap.ui.model.FilterOperator.Contains, newValue);
            filters1.push(filter);
            filtersT.push(new sap.ui.model.Filter(filters1, false));
            var list = this.getView().byId(tabla);
            var binding = list.getBinding("rows");
            binding.filter(new sap.ui.model.Filter(filtersT, true));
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
        formatoTipoCarga: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                if (est === "N") {
                    return "Consignación";
                } else if (est === "C") {
                    return "Contratista";
                } else if (est === "V") {
                    return "Nota de Cred. sin pedido";
                } else if (est === "S") {
                    return "Suministros";
                } else if (est === "H") {
                    return "Servicios";
                } else if (est === "M") {
                    return "Miscelaneos";
                } else if (est === "D") {
                    return "Nota de Cred. con pedido";
                }
            } else {
                return "Sin Vale/HES";
            }
        },
        formatoEstadoTextBoton: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                if (est === "Validacion_CPE_SUNAT") {
                    return "Habilitar / Inhabilitar";
                } else if (est === "Validacion_dias_habiles") {
                    return "Habilitar / Inhabilitar";
                } else if (est === "Validacion_dias_calendario") { //I@MM-16/12/2021-Ticket-2021-999
                    return "Habilitar / Inhabilitar";
                } else if (est === "Validacion_porcentaje_tolerancia") {
                    return "Habilitar / Inhabilitar";
                } else if (est === "Descarga_total_de_facturas") {
                    return "Descarga";
                } else if (est === "Validacion_reporte01" || est === "Validacion_reporte02") {
                    return "Editar";
                } else if (est === "Contacto_Comunicar") {
                    return "Editar";
                } else if (est === "Cantidad_habiles_para_facturar") { //MM-20240207-MEJORA
                    return "Editar";
                }
            }
        },
        formatoEstadoIconBoton: function (est) {
            if (est !== "" && est !== null && est !== undefined) {
                if (est === "Validacion_CPE_SUNAT") {
                    return "sap-icon://edit";
                } else if (est === "Validacion_dias_habiles") {
                    return "sap-icon://edit";
                } else if (est === "Validacion_dias_calendario") { //I@MM-16/12/2021-Ticket-2021-999
                    return "sap-icon://edit";
                } else if (est === "Validacion_porcentaje_tolerancia") {
                    return "sap-icon://edit";
                } else if (est === "Descarga_total_de_facturas") {
                    return "sap-icon://excel-attachment";
                }
            }
        },
        btnDescargarFacturasTotal: function () {
            var oView = this.getView();
            var oModel = oView.getModel("myParam");
            oView.setModel(oModel);

            /* $.ajax({ //HABILITAR
                type: "GET",
                url: this.varTableURL + "/" + this.varTableT_FAC + "?$format=json",
                success: function (response) {
                    var oModelJSON = new sap.ui.model.json.JSONModel(response.value);
                    var tamTabla = oModelJSON.getData().length;
                    var vector = [];
                    var llave = {};
                    for (var i = 0; i < tamTabla; i++) {
                        llave = {};
                        llave.EM_RUC11 = oModelJSON.getData()[i].EM_RUC;
                        llave.US_RUC11 = oModelJSON.getData()[i].US_RUC;
                        llave.ID_FACTURA11 = oModelJSON.getData()[i].ID_FACTURA;
                        llave.CODIGO_CONCENTRACION11 = oModelJSON.getData()[i].CODIGO_CONCENTRACION;
                        llave.DIRECCION11 = oModelJSON.getData()[i].DIRECCION;
                        llave.ESTADO11 = this.formatoEstado(oModelJSON.getData()[i].ESTADO);
                        llave.FC_FEC_EMISION11 = oModelJSON.getData()[i].FC_FEC_EMISION;
                        llave.FC_FEC_REGISTRO11 = oModelJSON.getData()[i].FC_FEC_REGISTRO;
                        llave.FC_HORA_REGISTRO11 = oModelJSON.getData()[i].FC_HORA_REGISTRO;
                        llave.FC_USER_REGISTRO11 = oModelJSON.getData()[i].FC_USER_REGISTRO;
                        llave.FEC_JOB11 = oModelJSON.getData()[i].FEC_JOB;
                        llave.GLOSA11 = oModelJSON.getData()[i].GLOSA;
                        llave.MONEDA11 = oModelJSON.getData()[i].MONEDA;
                        llave.NOM_COMERCIAL11 = oModelJSON.getData()[i].NOM_COMERCIAL;
                        llave.NOM_DEM_RAZ11 = oModelJSON.getData()[i].NOM_DEM_RAZ;
                        llave.NOM_DEM_RAZ_ADQ11 = oModelJSON.getData()[i].NOM_DEM_RAZ_ADQ;
                        llave.RUC_ADQ11 = oModelJSON.getData()[i].RUC_ADQ;
                        llave.TASA_IGV11 = oModelJSON.getData()[i].TASA_IGV;
                        llave.TIPO_CARGA11 = this.formatoTipoCarga(oModelJSON.getData()[i].TIPO_CARGA);
                        llave.TIPO_DOC11 = oModelJSON.getData()[i].TIPO_DOC;
                        llave.TIPO_OPERACION11 = oModelJSON.getData()[i].TIPO_OPERACION;
                        llave.TOTAL_DESC11 = oModelJSON.getData()[i].TOTAL_DESC;
                        llave.TOTAL_IGV11 = oModelJSON.getData()[i].TOTAL_IGV;
                        llave.TOTAL_IMP11 = oModelJSON.getData()[i].TOTAL_IMP;
                        llave.UBL11 = oModelJSON.getData()[i].UBL;
                        llave.BANCO11 = oModelJSON.getData()[i].BANCO;
                        llave.CONDICION_PAGO11 = oModelJSON.getData()[i].CONDICION_PAGO;
                        llave.FEC_PAGO11 = oModelJSON.getData()[i].FEC_PAGO;
                        llave.FEC_TEN11 = oModelJSON.getData()[i].FEC_TEN;
                        llave.TEXTO_CAB_DOCUMENTO11 = oModelJSON.getData()[i].TEXTO_CAB_DOCUMENTO;
                        llave.FEC_BASE11 = oModelJSON.getData()[i].FEC_BASE;
                        llave.FEC_CONTABILIZACION11 = oModelJSON.getData()[i].FEC_CONTABILIZACION;
                        llave.FEC_VENCIMIENTO11 = oModelJSON.getData()[i].FEC_VENCIMIENTO;
                        vector.push(llave);
                    }
                    var oView = this.getView();
                    var oModel = oView.getModel("myParam");
                    oModel.setProperty("/tbListT_FAC_Excel", vector);
                    this.onExport();
                }.bind(this),
                error: function (oError) { }.bind(this)
            }); */
        },
        onExport: function () {
            var aCols, aProducts, oSettings, oSheet;
            aCols = this.createColumnConfig();
            aProducts = this.getView().getModel("myParam").getProperty('/tbListT_FAC_Excel');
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
                label: 'EM_RUC',
                property: 'EM_RUC11',
                type: 'string'
            });
            aCols.push({
                label: 'US_RUC',
                property: 'US_RUC11',
                type: 'string'
            });
            aCols.push({
                label: 'ID_FACTURA',
                property: 'ID_FACTURA11',
                type: 'string'
            });
            aCols.push({
                label: 'ESTADO',
                property: 'ESTADO11',
                type: 'string'
            });
            aCols.push({
                label: 'FC_FEC_EMISION',
                property: 'FC_FEC_EMISION11',
                type: 'string'
            });
            aCols.push({
                label: 'FC_FEC_REGISTRO',
                property: 'FC_FEC_REGISTRO11',
                type: 'string'
            });
            aCols.push({
                label: 'FC_HORA_REGISTRO',
                property: 'FC_HORA_REGISTRO11',
                type: 'string'
            });
            aCols.push({
                label: 'MONEDA',
                property: 'MONEDA11',
                type: 'string'
            });
            aCols.push({
                label: 'NOM_COMERCIAL',
                property: 'NOM_COMERCIAL11',
                type: 'string'
            });
            aCols.push({
                label: 'TASA_IGV',
                property: 'TASA_IGV11',
                type: 'string'
            });
            aCols.push({
                label: 'TIPO_CARGA',
                property: 'TIPO_CARGA11',
                type: 'string'
            });
            aCols.push({
                label: 'TIPO_DOC',
                property: 'TIPO_DOC11',
                type: 'string'
            });
            aCols.push({
                label: 'TOTAL_IGV',
                property: 'TOTAL_IGV11',
                type: 'string'
            });
            aCols.push({
                label: 'TOTAL_IMP',
                property: 'TOTAL_IMP11',
                type: 'string'
            });
            return aCols;
        },
        onPress_logout: function () { window.location.replace('./logout'); },
    });
});