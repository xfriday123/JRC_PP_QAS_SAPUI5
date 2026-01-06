sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageBox",
	"sap/m/MessageToast",
	"sap/ui/core/BusyIndicator",
	"sap/ui/core/Fragment"
], function (Controller, JSONModel, MessageBox, MessageToast, BusyIndicator, Fragment) {
	"use strict";

	return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Registro_Factura_Sin_Vale", {

		varTableURL: "",
		varTableDocument: "",
		varTableDocumentConsultar: "",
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
		_file: "",

		ordenCompraGlobal: null,
		posFacturaGlobal: null,
		fileGlobal: null,
		varContValidar: 0,
		varRucDeLaEmpresa: "",
		varTotalInsert: 0,
		varTotalInsertEje: 0,
		varTotalInsertEjeError: 0,
		varTotalInsertEjeErrorVal: false,
		varEstadoSunat1: null,
		varVariableAsignacionTolerancia: 0,

		onAfterRendering: function () {

			var oModel = this.getView().getModel("myParam");
			this.token = oModel.getProperty("/token");
			console.log("this.token");
			console.log(this.token);
		},

		limpiarPantalla: function () {
			//var oSplitApp = this.getView().byId("SplitAppDemo1");
			//var oMasterNav = oSplitApp.getAggregation("_navMaster");
			//oMasterNav.setVisible(false);

			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);
			this.oBDURl = oModel.getProperty("/listurlBD/bdClientes");
			// Tablas
			this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
			this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
			this.varTableDocumentConsultar = oModel.getProperty("/listTablasOData/clistTablasODataDocumentConsultar");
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

			this.getView().byId("idTotalDescuentos").setValue("     ");
			this.getView().byId("idTotalIGV").setValue("     ");
			this.getView().byId("idImporteTotal").setValue("     ");
			this.varRucDeLaEmpresa = oModel.getProperty("/usuarioRuc");

			this.getView().byId("idValidacionFacySunat1").setText("Estado del contribuyente a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat1").setType("Information");
			this.getView().byId("idValidacionFacySunat2").setText("Estado del contribuyente a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat2").setType("Information");
			this.getView().byId("idValidacionFacySunat3").setText("Condición de domicilio a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat3").setType("Information");
			this.getView().byId("idValidacionFacySunat4").setText("Estado de la validación de la firma del comprobante : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat4").setType("Information");
			this.getView().byId("idValidacionDoc").setText("Sin Documentos Sustentos a asignar");
			this.getView().byId("idValidacionDoc").setType("Information");
			// Iniciar Cabecera de la factura XML
			oModel.setProperty("/listItemCabeceraFactura", []);
			var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
			var llaveCabeceraFacLabel = [];
			llaveCabeceraFacLabel[0] = "Versión del UBL";
			//	llaveCabeceraFacLabel[1] = "Numeración de la Factura";
			llaveCabeceraFacLabel[1] = "Fecha de Emisión";
			llaveCabeceraFacLabel[2] = "Nombres o Denominación o Razón Social";
			llaveCabeceraFacLabel[3] = "Nombre Comercial";
			llaveCabeceraFacLabel[4] = "Número de RUC";
			llaveCabeceraFacLabel[5] = "Tipo de documento";
			llaveCabeceraFacLabel[6] = "Número de RUC del adquirente o usuario";
			llaveCabeceraFacLabel[7] = "Nombres o Denominación o Razón Social del adquirente o usuario";
			llaveCabeceraFacLabel[8] = "Moneda";
			llaveCabeceraFacLabel[9] = "Tasa de IGV";
			llaveCabeceraFacLabel[10] = "Tipo de detracción";
			llaveCabeceraFacLabel[11] = "Dirección";

			var llaveCabeceraFacValue = [];
			llaveCabeceraFacValue[0] = "-----";
			//	llaveCabeceraFacValue[1] = "-----";
			llaveCabeceraFacValue[1] = "-----";
			llaveCabeceraFacValue[2] = "-----";
			llaveCabeceraFacValue[3] = "-----";
			llaveCabeceraFacValue[4] = "-----";
			llaveCabeceraFacValue[5] = "-----";
			llaveCabeceraFacValue[6] = "-----";
			llaveCabeceraFacValue[7] = "-----";
			llaveCabeceraFacValue[8] = "-----";
			llaveCabeceraFacValue[9] = "-----";
			llaveCabeceraFacValue[10] = "-----";
			llaveCabeceraFacValue[11] = "-----";

			var llaveCabecera = {};
			for (var i = 0; i < llaveCabeceraFacValue.length; i++) {
				llaveCabecera = {};
				llaveCabecera.label = llaveCabeceraFacLabel[i];
				llaveCabecera.value = llaveCabeceraFacValue[i];
				vectorCabeceraFactura.push(llaveCabecera);
			}
			oModel.setProperty("/pages/0/description", "-Sin asignar-");
			oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);
			oModel.setProperty("/listItemDetalleFactura", []);

			this.getView().byId("idFacturar").setEnabled(false);
			this.getView().byId("idAnadirDocSus").setEnabled(false);
			this.getView().byId("idErrores").setVisible(false);
			oModel.setProperty("/usuarioLogin", oModel.getProperty("/listUsuario"));
			console.log(oModel.getProperty("/usuarioLogin"));
			var varUsuario = oModel.getProperty("/usuarioLogin");
			var varRUC = oModel.getProperty("/usuarioRuc");
			var url = "" + this.varTableURL + "/";

			var comboTipo = this.getView().byId("idComboTipo");
			comboTipo.getBinding("items").refresh(true);
			var firstItem = comboTipo.getItems()[0];
			comboTipo.setSelectedItem(firstItem, true);
			this.getView().byId("idComboTipo").setValueState("None");

			this.byId("idCodigoDetra").setSelectedKey("NA");
			this.getView().byId("idCodigoDetra").setValueState("None");

			this.getView().byId("idComboTipo").setEnabled(false);
			this.varContValidar = 0;

			var model = this.getView().getModel("myParam");
			model.setProperty("/listTablaDocumentos", []);

			this.met_detracciones();
		},

		onInit: function () {
			var oThis = this;
			oThis.getRouter().getRoute("Vista_Registro_Factura_Sin_Vale").attachMatched(this._onRouteMatched, this);
			this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
			this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");
		},

		_onRouteMatched: function () {

			//var oSplitApp = this.getView().byId("SplitAppDemo1");
			//var oMasterNav = oSplitApp.getAggregation("_navMaster");
			//oMasterNav.setVisible(false);

			var oModel = this.getView().getModel("myParam");
			this.getView().setModel(oModel);

			this.getView().byId("idTextoSociedad").setText(oModel.getProperty("/textoSociedadVistas"));
			this.getView().byId("productInput").setText(oModel.getProperty("/textoProveedorVistas"));
			this.getView().byId("productInputEstan").setText(oModel.getProperty("/textoProveedorVistas"));
			console.log(oModel.getProperty("/listTipoDeUsuario"))
			console.log(oModel.getProperty("/listTipoDeUsuarioID"))
			console.log(oModel.getProperty("/usuarioLoginID"))

			this.getView().byId("idTotalDescuentos").setValue("     ");
			this.getView().byId("idTotalIGV").setValue("     ");
			this.getView().byId("idImporteTotal").setValue("     ");
			this.varRucDeLaEmpresa = oModel.getProperty("/usuarioRuc");
			console.log('this.varRucDeLaEmpresa');
			console.log(this.varRucDeLaEmpresa);

			this.getView().byId("idValidacionFacySunat1").setText("Estado del contribuyente a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat1").setType("Information");
			this.getView().byId("idValidacionFacySunat2").setText("Estado del contribuyente a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat2").setType("Information");
			this.getView().byId("idValidacionFacySunat3").setText("Condición de domicilio a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat3").setType("Information");
			this.getView().byId("idValidacionFacySunat4").setText("Estado de la validación de la firma del comprobante : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat4").setType("Information");
			this.getView().byId("idValidacionDoc").setText("Sin Documentos Sustentos a asignar");
			this.getView().byId("idValidacionDoc").setType("Information");


			// Iniciar Cabecera de la factura XML
			oModel.setProperty("/listItemCabeceraFactura", []);

			var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
			var llaveCabeceraFacLabel = [];
			llaveCabeceraFacLabel[0] = "Versión del UBL";
			//	llaveCabeceraFacLabel[1] = "Numeración de la Factura";
			llaveCabeceraFacLabel[1] = "Fecha de Emisión";
			llaveCabeceraFacLabel[2] = "Nombres o Denominación o Razón Social";
			llaveCabeceraFacLabel[3] = "Nombre Comercial";
			llaveCabeceraFacLabel[4] = "Número de RUC";
			llaveCabeceraFacLabel[5] = "Tipo de documento";
			llaveCabeceraFacLabel[6] = "Número de RUC del adquirente o usuario";
			llaveCabeceraFacLabel[7] = "Nombres o Denominación o Razón Social del adquirente o usuario";
			llaveCabeceraFacLabel[8] = "Moneda";
			llaveCabeceraFacLabel[9] = "Tasa de IGV";
			llaveCabeceraFacLabel[10] = "Tipo de detracción";
			llaveCabeceraFacLabel[11] = "Dirección";

			var llaveCabeceraFacValue = [];
			llaveCabeceraFacValue[0] = "-----";
			//	llaveCabeceraFacValue[1] = "-----";
			llaveCabeceraFacValue[1] = "-----";
			llaveCabeceraFacValue[2] = "-----";
			llaveCabeceraFacValue[3] = "-----";
			llaveCabeceraFacValue[4] = "-----";
			llaveCabeceraFacValue[5] = "-----";
			llaveCabeceraFacValue[6] = "-----";
			llaveCabeceraFacValue[7] = "-----";
			llaveCabeceraFacValue[8] = "-----";
			llaveCabeceraFacValue[9] = "-----";
			llaveCabeceraFacValue[10] = "-----";
			llaveCabeceraFacValue[11] = "-----";

			var llaveCabecera = {};
			for (var i = 0; i < llaveCabeceraFacValue.length; i++) {
				llaveCabecera = {};
				llaveCabecera.label = llaveCabeceraFacLabel[i];
				llaveCabecera.value = llaveCabeceraFacValue[i];
				vectorCabeceraFactura.push(llaveCabecera);
			}
			oModel.setProperty("/pages/0/description", "-Sin asignar-");
			oModel.setProperty("/pages/0/groups/0/elements", vectorCabeceraFactura);

			oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);
			oModel.setProperty("/listItemDetalleFactura", []);


			// Borrar seleccion checks de las tablas
			this.getView().byId("idXML").setValue("");
			this.getView().byId("idFacturar").setEnabled(false);
			// this.getView().byId("idValidacionFacAsig").setText("Sin items a asignar");
			// this.getView().byId("idValidacionFacAsig").setType("Information");
			this.getView().byId("idAnadirDocSus").setEnabled(false);
			this.getView().byId("idErrores").setVisible(false);



			this.oBDURl = oModel.getProperty("/listurlBD/bdClientes");
			// Tablas
			this.varTableURL = oModel.getProperty("/listTablasOData/clistTablasODataURL");
			this.varTableDocument = oModel.getProperty("/listTablasOData/clistTablasODataDocument");
			this.varTableDocumentConsultar = oModel.getProperty("/listTablasOData/clistTablasODataDocumentConsultar");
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

			var comboTipo = this.getView().byId("idComboTipo");
			comboTipo.getBinding("items").refresh(true);
			var firstItem = comboTipo.getItems()[0];
			comboTipo.setSelectedItem(firstItem, true);
			this.getView().byId("idComboTipo").setValueState("None");

			this.byId("idCodigoDetra").setSelectedKey("NA");
			this.getView().byId("idCodigoDetra").setValueState("None");

			this.getView().byId("idComboTipo").setEnabled(false);
			this.varContValidar = 0;

			var model = this.getView().getModel("myParam");
			model.setProperty("/listTablaDocumentos", []);

			this.met_detracciones();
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

					/* Tabla de servicios */
					const data_s = JSON.parse(response).T_VAL_SOC;
					console.log(data_s);

					let o_vector_s = [];
					let o_llave_s = {};
					data_s.forEach(reg => {
						o_llave_s = {};

						if (reg.VAL_SOC === "E1" && reg.SOCIEDAD === oModel.getProperty("/usuarioSociedad")) {
							o_llave_s.SERVICIO = "Validacion_CPE_SUNAT";
							o_llave_s.CAMPO1 = "";
							o_llave_s.CAMPO2 = "";
							o_llave_s.CAMPO3 = "";
							o_llave_s.ESTADO = reg.APLICA;
							o_llave_s.FLAG1 = "";
							o_llave_s.FLAG2 = "";
							o_llave_s.FLAG3 = "";
							o_vector_s.push(o_llave_s);
						}

						if (reg.VAL_SOC === "V1" && reg.SOCIEDAD === oModel.getProperty("/usuarioSociedad")) {
							o_llave_s.SERVICIO = "Validacion_porcentaje_tolerancia";
							o_llave_s.CAMPO1 = reg.APLICA === "X" ? "0.05" : "0.00";;
							o_llave_s.CAMPO2 = "";
							o_llave_s.CAMPO3 = "";
							o_llave_s.ESTADO = reg.APLICA;
							o_llave_s.FLAG1 = "";
							o_llave_s.FLAG2 = "";
							o_llave_s.FLAG3 = "";
							o_vector_s.push(o_llave_s);
						}
					});
					console.log(o_vector_s);
					oModel.setProperty("/T_SERVICIOS", o_vector_s)
					this.met_servicios();

				}.bind(this),
				error: function (oError) {
					console.log(oError)
				}.bind(this)
			});

			var o_detraccion_mat = oModel.getProperty("/T_MAT_DETRACCION");
			var o_detraccion_ser = oModel.getProperty("/T_SERV_DETRACCION");

			oModel.setProperty("/tblMatDetraccion", o_detraccion_mat);
			oModel.setProperty("/tblServDetraccion", o_detraccion_ser);
			oModel.setProperty("/listMatDetraccion", o_detraccion_mat);
			oModel.setProperty("/listServDetraccion", o_detraccion_ser);
		},

		met_servicios: function () {

			var oModel = this.getView().getModel("myParam");

			var o_servicios = oModel.getProperty("/T_SERVICIOS");

			/* let o_vector_1 = o_servicios.filter(
				reg => reg.SERVICIO === "Validacion_dias_habiles"
			);
			oModel.setProperty("/listTablasODataDiasHabiles", o_vector_1); */

			/* let o_vector_2 = o_servicios.filter(
				reg => reg.SERVICIO === "Validacion_dias_calendario"
			);
			oModel.setProperty("/listTablasODataDiasCalendario", o_vector_2); */

			let o_vector_3 = [];
			o_servicios.forEach(reg => {
				if (reg.SERVICIO === "Validacion_porcentaje_tolerancia") {
					o_vector_3.push(reg);
					this.varVariableAsignacionTolerancia = reg.CAMPO1;
				}
			});
			oModel.setProperty("/listTablasODataTolerancia", o_vector_3);

			o_servicios.forEach(reg => {
				if (reg.SERVICIO === "Validacion_CPE_SUNAT") {
					this.varEstadoSunat1 = reg.ESTADO;
				}
			});
		},

		btnCredenciales: function () {

			var oThis = this;
			var oView = oThis.getView();
			var oModel = oView.getModel("myParam");


			var usuarioGuardado = oModel.getProperty("/sunatUsuario");
			var contrasenaGuardado = oModel.getProperty("/sunatContrasena");

			var varNumFactura = oModel.getProperty("/listItemCabeceraFactura/1/value");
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

			var varTipoNumComprobante = oModel.getProperty("/listItemCabeceraFactura/5/value");
			var vartamtblListTipoDocumento = oModel.getProperty("/listTipoDocumento").length;

			for (var i = 0; i < vartamtblListTipoDocumento; i++) {
				var varTipo = oModel.getProperty("/listTipoDocumento/" + i + "/clistTipoDocumentoCodigo");
				if (varTipo === varTipoNumComprobante.substr(0, 2)) {
					var varRespuesta = oModel.getProperty("/listTipoDocumento/" + i + "/clistTipoDocumentoDescripcion");
				}
			}
			var varNumFactura = oModel.getProperty("/pages/0/description");
			varNumFactura = varNumFactura.split("-");
			var varSerieComprobante = null;
			var iconoSerieComprobante = "sap-icon://message-information";
			var colorSerieComprobante = "#0982C7";
			if (varNumFactura[0] === "" || varNumFactura[0] === "Sin asignar") {
				varSerieComprobante = "Sin cargar XML";
			} else {
				varSerieComprobante = varNumFactura[0];
				iconoSerieComprobante = "sap-icon://complete";
				colorSerieComprobante = "#29C709";
			}

			var varNumComprobante = null;
			var iconoNumComprobante = "sap-icon://message-information";
			var colorNumComprobante = "#0982C7";
			if (varNumFactura[1] === "" || varNumFactura[1] === "Sin asignar") {
				varNumComprobante = "Sin cargar XML";
			} else {
				varNumComprobante = varNumFactura[1];
				iconoNumComprobante = "sap-icon://complete";
				colorNumComprobante = "#29C709";
			}

			var varRucComprobante = null;
			var iconoRucComprobante = "sap-icon://message-information";
			var colorRucComprobante = "#0982C7";
			if (vectorProductstxt[1].Dato === "") {
				varRucComprobante = "Sin cargar XML";
			} else {
				varRucComprobante = oModel.getProperty("/listItemCabeceraFactura/6/value");
				iconoRucComprobante = "sap-icon://complete";
				colorRucComprobante = "#29C709";
			}

			var varTipoDesComprobante = null;
			var iconoTipoDesComprobante = "sap-icon://message-information";
			var colorTipoDesComprobante = "#0982C7";
			if (vectorProductstxt[1].Dato === "") {
				varTipoDesComprobante = "Sin cargar XML";
			} else {
				varTipoDesComprobante = varRespuesta;
				iconoTipoDesComprobante = "sap-icon://complete";
				colorTipoDesComprobante = "#29C709";
			}

			var oDialog = new sap.m.Dialog("Dialog", {
				resizable: true,
				draggable: true,
				title: "Validación con SUNAT",
				contentWidth: "350px",
				modal: true,
				type: "Message",
				content: [
					new sap.m.Label({
						text: "Credenciales",
						design: "Bold",
						width: "100%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Usuario",
						width: "100%"
					}),
					new sap.m.Input({
						id: "idUsuarioSut",
						value: usuarioGuardado,
						editable: true,
						valueStateText: "Se requiere el ingreso de su usuario SUNAT.",
						maxLength: 20,
						placeholder: "Ingrese usuario (20) ...",
						required: true,
						width: "100%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Contraseña",
						width: "100%"
					}),
					new sap.m.Input({
						id: "idContrasenaSut",
						type: "Password",
						value: contrasenaGuardado,
						editable: true,
						maxLength: 20,
						valueStateText: "Se requiere la contraseña de su usuario SUNAT.",
						placeholder: "Ingrese contraseña (20) ...",
						required: true,
						width: "82%"
					}),
					new sap.m.Label({
						text: "",
						width: "3%"
					}),
					new sap.m.ToggleButton({
						icon: "sap-icon://show",
						press: function (oEvent) {
							var varTipoInput = sap.ui.getCore().byId('idContrasenaSut').getType();
							if (varTipoInput === "Password") {
								sap.ui.getCore().byId('idContrasenaSut').setType("Text");
							} else {
								sap.ui.getCore().byId('idContrasenaSut').setType("Password");
							}
						},
						width: "15%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Datos Factura para Validar",
						design: "Bold",
						width: "100%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Ruc de Comprobante: ",
						width: "60%"
					}),
					new sap.ui.core.Icon({
						src: iconoRucComprobante,
						class: "size1",
						color: colorRucComprobante,
						width: "10%"
					}),
					new sap.m.Label({
						text: varRucComprobante,
						width: "30%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Tipo de Comprobante: ",
						width: "60%"
					}),
					new sap.ui.core.Icon({
						src: iconoTipoDesComprobante,
						class: "size1",
						color: colorTipoDesComprobante,
						width: "10%"
					}),
					new sap.m.Label({
						text: varTipoDesComprobante,
						width: "30%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Serie de Comprobante: ",
						width: "60%"
					}),
					new sap.ui.core.Icon({
						src: iconoSerieComprobante,
						class: "size1",
						color: colorSerieComprobante,
						width: "10%"
					}),
					new sap.m.Label({
						text: varSerieComprobante,
						width: "30%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Número de Comprobante: ",
						width: "60%"
					}),
					new sap.ui.core.Icon({
						src: iconoNumComprobante,
						class: "size1",
						color: colorNumComprobante,
						width: "10%"
					}),
					new sap.m.Label({
						text: varNumComprobante,
						width: "30%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					})
				],
				beginButton: new sap.m.Button("btnVisibleGeneral", {
					icon: "sap-icon://save",
					text: "Guardar",
					visible: true,
					press: function () {
						var canContinue = true;
						var inputs = [
							sap.ui.getCore().byId("idUsuarioSut"),
							sap.ui.getCore().byId("idContrasenaSut")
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
							var sunatUsuario = sap.ui.getCore().byId("idUsuarioSut").getValue();
							var sunatContrasena = sap.ui.getCore().byId("idContrasenaSut").getValue();
							oModel.setProperty("/sunatUsuario", sunatUsuario);
							oModel.setProperty("/sunatContrasena", sunatContrasena);
							sap.m.MessageToast.show("Se guardaron las credenciales correctamente");
							oDialog.close();
						} else {
							var dialog = new sap.m.Dialog({
								title: "Alerta",
								type: "Message",
								state: "Warning",
								content: new sap.m.Text({
									text: "Se requiere ingresar todas las credenciales."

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
							oDialog.close();
						}
					}.bind(this)
				}),
				endButton: new sap.m.Button({
					icon: "sap-icon://cancel",
					text: "Cancelar",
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
		formatText: function (sValue) {
			//debugger;
			var sNewString = '';
			var formattedText = '';
			var linkLength = (sValue.match(/&/g) || []).length + 1;
			if (sValue.indexOf('&') != -1) {
				sNewString = '';
				var main = sValue.split('&');
				for (var i = 0; i < main.length; i++) {
					var child = main[i].split('-');
					sNewString += child + '&';
				}
				formattedText = sNewString.replace(/&/g, "\n");
			} else {
				formattedText = sValue;
			}
			return formattedText;
		},
		subTotalOrdenCompra: function (contenido) {
			var myParam = this.getView().getModel("myParam");
			var total = 0;
			var valorNeto = myParam.getProperty(this.posFacturaGlobal + "/clistItemDetalleFacturaValortotalNetoXItem");
			var valorNetoMas5 = parseFloat(valorNeto) + 1;
			valorNetoMas5 = valorNetoMas5.toFixed(2);
			var valorNetoMenos5 = parseFloat(valorNeto) - 1;
			valorNetoMenos5 = valorNetoMenos5.toFixed(2);

			for (var i = 0; i < contenido.length; i++) {
				var valorIngreso = contenido[i].DE_TOTAL;
				if (valorIngreso === null || valorIngreso === undefined || valorIngreso === "") {
					valorIngreso = "0";
				}
				total += parseFloat(valorIngreso.toString().replace(',', ''));
			}
			total = total.toFixed(2);
			myParam.setProperty(this.posFacturaGlobal + "/clistItemDetalleFacturaTotal", total);
			myParam.setProperty("/facturaSeleccionada/0/TOTAL", total);
			if (contenido.length !== 0) {
				var totalValor = parseFloat(total);
				if (totalValor <= parseFloat(valorNetoMas5) && totalValor >= parseFloat(valorNetoMenos5)) {
					myParam.setProperty(this.posFacturaGlobal + "/clistItemDetalleFacturaEstado", "Asignado");
				} else if (totalValor > parseFloat(valorNetoMas5)) {
					myParam.setProperty(this.posFacturaGlobal + "/clistItemDetalleFacturaEstado", "Sobre-Asignado");
				} else {
					myParam.setProperty(this.posFacturaGlobal + "/clistItemDetalleFacturaEstado", "Falta Asignar");
				}

			} else {
				myParam.setProperty(this.posFacturaGlobal + "/clistItemDetalleFacturaEstado", "Sin Asignar");
			}
			var subTotal = [];
			var llaveSub = {};
			llaveSub.total = total;
			subTotal.push(llaveSub);
			myParam.setProperty("/subTotal", subTotal);
			sap.ui.getCore().byId("idTableTotal").getBinding("rows").refresh(true);
			//	this.verificarAsignaciónPosFactura();
		},
		verificarAsignaciónPosFactura: function () {
			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");
			var myParam = this.getView().getModel("myParam");
			var listaItem = myParam.getProperty("/listItemDetalleFactura");
			var flag1 = this.getView().byId("idValidacionFacySunat1").getType();
			var flag2 = this.getView().byId("idValidacionFacySunat2").getType();
			var flag3 = this.getView().byId("idValidacionFacySunat3").getType();
			var asignado = true;
			for (var i = 0; i < listaItem.length; i++) {
				if (listaItem[i].clistItemDetalleFacturaEstado !== "Asignado") {
					asignado = true;
				}
			}
			if (listaItem.length !== 0) {
				var vartamtblDocOK = oModel.getProperty("/listTablaDocumentos").length;
				if (asignado) {
					//this.getView().byId("idValidacionFacAsig").setText("Todos los items de la factura asignadas.");
					//this.getView().byId("idValidacionFacAsig").setType("Success");
					if (this.varContValidar === 4) {//gm17102025
						if (vartamtblDocOK !== 0 && this.getView().byId("idValidacionDoc").getType() !== "Warning" && this.getView().byId(
							"idValidacionDoc").getType() !== "Information" && (flag1 != 'Error' && flag2 != 'Error' && flag3 != 'Error')) { // quitar || vartamtblDocOK === 0 20200116
							this.getView().byId("idFacturar").setEnabled(true);
						} else {
							this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
						}
					} else {
						if (this.varEstadoSunat1 === "X") {
							this.getView().byId("idFacturar").setEnabled(false);
						} else {
							if (vartamtblDocOK !== 0 && this.getView().byId("idValidacionDoc").getType() !== "Warning" && this.getView().byId(
								"idValidacionDoc").getType() !== "Information" && (flag1 != 'Error' && flag2 != 'Error' && flag3 != 'Error')) { // quitar || vartamtblDocOK === 0 20200116
								this.getView().byId("idFacturar").setEnabled(true);
							} else {
								this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
							}
						}
					}
				} else {
					//this.getView().byId("idValidacionFacAsig").setText("Se requiere asignar todos los items de la factura.");
					//this.getView().byId("idValidacionFacAsig").setType("Warning");
					this.getView().byId("idFacturar").setEnabled(false);
				}
			} else {
				//this.getView().byId("idValidacionFacAsig").setText("Sin items a asignar.");
				//this.getView().byId("idValidacionFacAsig").setType("Information");
				this.getView().byId("idFacturar").setEnabled(false);
			}
		},

		change: async function (e) {
			sap.ui.getCore()._file = e.getParameter("files") && e.getParameter("files")[0];
			this._file = e.getParameter("files") && e.getParameter("files")[0];

			var aNewFiles = e.getParameter("files")[0];
			let arrayBuffer = await aNewFiles.arrayBuffer();
			let uint8Array = new Uint8Array(arrayBuffer);

			let binaryString = "";
			for (let i = 0; i < uint8Array.length; i++) {
				binaryString += String.fromCharCode(uint8Array[i]);
			}
			let base64 = btoa(binaryString);

			var oModel = this.getView().getModel("myParam");
			oModel.setProperty("/listDocumentoXMLbinario", base64)
		},

		fun_sumar_dias: function (fecha, dias) { //MM-20240207-MEJORA
			fecha.setDate(fecha.getDate() + dias);
			return fecha;
		},

		btnAnadirCargarXMLTabla: async function (e) { //MM-20240207-MEJORA

			try {
				var oModel = this.getView().getModel("myParam");
				var varNameXML = this.getView().byId("idXML").getValue();
				var listItemDetalleFactura = oModel.getProperty("/listItemDetalleFactura");

				var view = this.getView();
				var inputs = [
					view.byId("idXML")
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
					if (listItemDetalleFactura.length === 0) {
						this.efectuarCargaFileXML2();
					} else {
						var dialogMensaje = new sap.m.Dialog({
							draggable: true,
							resizable: true,
							contentWidth: "370px",
							title: "Documento " + varNameXML,
							content: [
								new sap.m.Label({
									text: "¿Está seguro de cargar el nuevo XML?",
									wrapping: true,
									design: "Bold",
									width: "100%"
								}),
								new sap.m.Label({
									text: "El detalle de la factura al igual que su cabecera serán reemplazados.",
									wrapping: true,
									width: "100%"
								})
							],
							state: "Warning",
							type: "Message",
							beginButton: new sap.m.Button({
								press: function () {
									dialogMensaje.close();
									this.varContValidar = 0;
									this.limpiarPantalla();
									this.efectuarCargaFileXML2();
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
					}

				} else {
					var dialog = new sap.m.Dialog({
						title: "Alerta",
						type: "Message",
						state: "Warning",
						content: new sap.m.Text({
							text: "Se requiere seleccionar alguna Factura."

						}),
						beginButton: new sap.m.Button({
							text: "OK",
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



			} catch (err) {
			}
		},

		funSumarDias: function (oFecha, oDias) {

			oFecha.setDate(oFecha.getDate() + oDias);
			return oFecha;
		},
		//End I@MM-16/12/2021-Ticket-2021-999

		fun_verificar_documento_devito: function (s_nombre) {

			var varNumFactura = s_nombre;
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

			var o_verificar = false;
			vectorProductstxt.forEach(reg => {
				if (reg.Dato === "08") {
					o_verificar = true;
				}
			});

			return o_verificar;
		},
		fun_verificar_documento_devito01: function (s_nombre) {

			var varNumFactura = s_nombre;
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

			var o_verificar = false;
			vectorProductstxt.forEach(reg => {
				if (reg.Dato === "01") {
					o_verificar = true;
				}
			});

			return o_verificar;
		},
		fun_verificar_documento_devito07: function (s_nombre) {

			var varNumFactura = s_nombre;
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

			var o_verificar = false;
			vectorProductstxt.forEach(reg => {
				if (reg.Dato === "07") {
					o_verificar = true;
				}
			});

			return o_verificar;
		},
		fun_completar_ceros: function (s_factura) { //MM-AJUSTES-20250917

			let o_respuesta = "";

			if (s_factura.trim() !== "" && s_factura !== undefined && s_factura !== null) {
				let [serie, numero] = s_factura.split("-");
				let numeroConCeros = numero.padStart(8, "0");
				let resultado = `${serie}-${numeroConCeros}`;
				o_respuesta = resultado
			}

			return o_respuesta
		},

		validarFacturaFechaEmision: function (varFechaEmision) { //20251128

			const anio = varFechaEmision.substring(0, 4);
			const mes = varFechaEmision.substring(5, 7);
			const dia = varFechaEmision.substring(8, 10);

			const fechaEmision = new Date(`${anio}-${mes}-${dia}`);
			fechaEmision.setHours(0, 0, 0, 0);

			const fechaActual = new Date();
			fechaActual.setHours(0, 0, 0, 0);

			const diffMs = fechaActual - fechaEmision;

			const diffDias = diffMs / (1000 * 60 * 60 * 24);

			if (diffDias > 7) {
				return false;
			}

			return true;
		},

		obtenerFechaMenos7Dias: function () { //20251128
			const hoy = new Date();
			hoy.setHours(0, 0, 0, 0);

			hoy.setDate(hoy.getDate() - 7);

			const dia = String(hoy.getDate()).padStart(2, '0');
			const mes = String(hoy.getMonth() + 1).padStart(2, '0');
			const anio = hoy.getFullYear();

			return `${dia}/${mes}/${anio}`;
		},

		efectuarCargaFileXML4: function () {
			var oModel = this.getView().getModel("myParam");
			var usuarioLogin = oModel.getProperty("/usuarioLogin");
			var usuarioRuc = oModel.getProperty("/usuarioRuc");
			var file = sap.ui.getCore()._file;
			oModel.setProperty("/listOrdenCompraSelect", []);
			oModel.setProperty("/listItemDetalleFactura", []);
			oModel.setProperty("/listErrores", []);
			oModel.setProperty("/listSDocumentosSustentos", []); //20250925
			this.getView().setBusy(true);
			this.getView().byId("idFacturar").setEnabled(false);

			try {
				if (file && window.FileReader) {
					var fechaUsu = new Date();
					var dia = fechaUsu.getDate();
					var mes = fechaUsu.getMonth() + 1;
					var minutos = fechaUsu.getMinutes();
					var segundos = fechaUsu.getSeconds();
					dia = dia.toString();
					mes = mes.toString();
					minutos = minutos.toString();
					segundos = segundos.toString();
					if (dia.length === 1) {
						dia = "0" + dia;
					}
					if (mes.length === 1) {
						mes = "0" + mes;
					}
					if (minutos.length === 1) {
						minutos = "0" + minutos;
					}
					if (segundos.length === 1) {
						segundos = "0" + segundos;
					}
					var dateUsu = fechaUsu.getFullYear() + '/' + mes + '/' + dia;
					var timeUsu = fechaUsu.getHours() + ":" + minutos + ":" + segundos;

					var oFileUploader = this.getView().byId("idXML");

					var file = jQuery.sap.domById(oFileUploader.getId() + "-fu").files[0];
					this.fileGlobal = file;
					var objeto = {};
					objeto.file = file;
					var calculo = file.size / 1024;
					calculo = calculo.toFixed(2);
					var fecha = file.lastModifiedDate;
					var diaFile = fecha.getDate();
					var mesFile = fecha.getMonth() + 1;
					var minutosFile = fecha.getMinutes();
					var segundosFile = fecha.getSeconds();
					diaFile = diaFile.toString();
					mesFile = mesFile.toString();
					minutosFile = minutosFile.toString();
					segundosFile = segundosFile.toString();
					if (diaFile.length === 1) {
						diaFile = "0" + diaFile;
					}
					if (mesFile.length === 1) {
						mesFile = "0" + mesFile;
					}
					if (minutosFile.length === 1) {
						minutosFile = "0" + minutosFile;
					}
					if (segundosFile.length === 1) {
						segundosFile = "0" + segundosFile;
					}
					var date = fecha.getFullYear() + '/' + mesFile + '/' + diaFile;
					var time = fecha.getHours() + ":" + minutosFile + ":" + segundosFile;

					objeto.fecha = date;
					objeto.hora = time;
					objeto.fechaUsu = dateUsu;
					objeto.horaUsu = timeUsu;
					objeto.tamano = calculo;
					objeto.nombreUsu = file.name;
					objeto.estado = "Cargado";
					oModel.setProperty("/documentoXML", objeto);
					this.funDatosXMLInsertado();
					var reader = new FileReader();
					reader.onload = function (evn) {
						try {
							var strCSV = evn.target.result; //string in CSV 
							var oModel2 = new sap.ui.model.xml.XMLModel();
							oModel2.setXML(strCSV);
							var sunatUsuario = oModel.getProperty("/sunatUsuario");
							var sunatContrasena = oModel.getProperty("/sunatContrasena");
							var varNumFacturaValid = this.fun_completar_ceros(oModel2.getProperty("/cbc:ID")); //MM-AJUSTES-20250917

							var varValidarTipoDeDocumento = oModel2.getProperty("/cbc:InvoiceTypeCode");
							if (this.fun_verificar_documento_devito(objeto.nombreUsu)) {
								varValidarTipoDeDocumento = "08";
								window.glbValidarTipoDeDocumento = "08";
							}
							if (this.fun_verificar_documento_devito01(objeto.nombreUsu)) {
								varValidarTipoDeDocumento = "01";
								window.glbValidarTipoDeDocumento = "01";
							}
							if (this.fun_verificar_documento_devito07(objeto.nombreUsu)) {
								varValidarTipoDeDocumento = "07";
								window.glbValidarTipoDeDocumento = "07";
							}
							var varValidarImporteTotal = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
							var varValidarMoneda2 = oModel2.getProperty("/cbc:DocumentCurrencyCode");
							var varTipoDeMoneda = "";
							if (varValidarMoneda2 === "USD") {
								varTipoDeMoneda = "1.000";
							} else {
								varTipoDeMoneda = "3.500";
							}

							//MM-AJUSTES-20250603
							var varCodTipoDoc = "";
							var varCodTipoDoc1 = oModel2.getProperty("/cbc:InvoiceTypeCode");
							var varCodTipoDoc2 = oModel2.getProperty("/n4:InvoiceTypeCode");
							var varCodTipoDoc3 = oModel2.getProperty("/n2:InvoiceTypeCode");
							if (varCodTipoDoc1 !== "") {
								varCodTipoDoc = varCodTipoDoc1;
							} else if (varCodTipoDoc2 !== "") {
								varCodTipoDoc = varCodTipoDoc2;
							} else if (varCodTipoDoc3 !== "") {
								varCodTipoDoc = varCodTipoDoc3;
							}
							//MM-AJUSTES-20250603

							/* var varMatrizDiasHabiles = oModel.getProperty("/listTablasODataDiasHabiles");
							var varOpcionValidarFacturaFechaEmision = "";
							if (varMatrizDiasHabiles[0].ESTADO === "X") {
								var varFecEmisionValidarFactura = oModel2.getProperty("/cbc:IssueDate");
								varOpcionValidarFacturaFechaEmision = this.validarFacturaFechaEmision(varFecEmisionValidarFactura);
							} else {
								varOpcionValidarFacturaFechaEmision = "S";
							} */

							//Begin I@MM-24/12/2021-Ticket-2021-525
							var varVersionFormaPagoValidar = "";
							if (this.fun_verificar_documento_devito(objeto.nombreUsu)) {
								varVersionFormaPagoValidar = "nota";
							}
							else if (this.fun_verificar_documento_devito01(objeto.nombreUsu)) {
								varVersionFormaPagoValidar = "factura";
							}
							else if (this.fun_verificar_documento_devito07(objeto.nombreUsu)) {
								varVersionFormaPagoValidar = "nota";
							} else {
								varVersionFormaPagoValidar = "";
								var varVersionFormaPagoValidar1 = oModel2.getProperty("/cac:PaymentTerms/0/cbc:PaymentMeansID");
								console.log(varVersionFormaPagoValidar1);
								if (varVersionFormaPagoValidar1 !== "") {
									varVersionFormaPagoValidar = varVersionFormaPagoValidar1;
								}
							}
							//End I@MM-24/12/2021-Ticket-2021-525

							//Begin I@MM-16/12/2021-Ticket-2021-999
							/* var varMatrizDiasCalendario = oModel.getProperty("/listTablasODataDiasCalendario");
							console.log(varMatrizDiasCalendario);
							var varOpcionValidarFacturaFechaEmisionDC = "";
							if (varMatrizDiasCalendario[0].ESTADO === "X") {

								var varFecEmisionValidarFacturaDC = "";
								var varFecEmisionValidarFacturaDC1 = oModel2.getProperty("/cbc:IssueDate");
								var varFecEmisionValidarFacturaDC2 = oModel2.getProperty("/n2:IssueDate");
								if (varFecEmisionValidarFacturaDC1 !== "") {
									varFecEmisionValidarFacturaDC = varFecEmisionValidarFacturaDC1;
								} else if (varFecEmisionValidarFacturaDC2 !== "") {
									varFecEmisionValidarFacturaDC = varFecEmisionValidarFacturaDC2;
								}

								varOpcionValidarFacturaFechaEmisionDC = this.validarFacturaFechaEmisionDC(varFecEmisionValidarFacturaDC);
							} else {
								varOpcionValidarFacturaFechaEmisionDC = "S";
							}
							console.log(varOpcionValidarFacturaFechaEmisionDC); */
							//End I@MM-16/12/2021-Ticket-2021-999

							////////////////////////////////////////////////////////////////////////
							var varOpcionValidarFacturaFechaEmision = true;
							if (this.varEstadoSunat1 === "X") {
								var varFecEmisionValidarFactura = ""; //20251128
								var varFecEmisionValidarFactura1 = oModel2.getProperty("/cbc:IssueDate"); //20251128
								var varFecEmisionValidarFactura2 = oModel2.getProperty("/n2:IssueDate"); //20251128
								if (varFecEmisionValidarFactura1 !== "") { //20251128
									varFecEmisionValidarFactura = varFecEmisionValidarFactura1;
								} else if (varFecEmisionValidarFactura2 !== "") {
									varFecEmisionValidarFactura = varFecEmisionValidarFactura2;
								}
								varOpcionValidarFacturaFechaEmision = this.validarFacturaFechaEmision(varFecEmisionValidarFactura); //20251128
							}
							console.log("varOpcionValidarFacturaFechaEmision: " + varOpcionValidarFacturaFechaEmision)

							var filtersValDocIns = [];
							var filterValDocIns;
							filterValDocIns = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, usuarioLogin);
							filtersValDocIns.push(filterValDocIns);
							filterValDocIns = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, this.varRucDeLaEmpresa);
							filtersValDocIns.push(filterValDocIns);
							filterValDocIns = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, varNumFacturaValid);
							filtersValDocIns.push(filterValDocIns);
							//var urlValDocIns = "/odatabnv/odata2.svc/";
							var urlValDocIns = "" + this.varTableURL + "/";
							var oModelValDocIns = new sap.ui.model.odata.v2.ODataModel(urlValDocIns, true);
							//oModelValDocIns.read("/T_FACs?$format=json", {
							if (varOpcionValidarFacturaFechaEmision) {
								if (varVersionFormaPagoValidar !== "") { //I@MM-24/12/2021-Ticket-2021-525

									/*oModelValDocIns.read("/" + this.varTableT_FAC + "?$format=json", {
										filters: filtersValDocIns,*/

									// PARAMETRO SOLO PARA ADMIN
									let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
									let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";


											if (varValidarTipoDeDocumento === "01" || varValidarTipoDeDocumento === "07") {
													////////////////////////////////////////////////////////////////////////
													oModel.setProperty("/listItemCabeceraFactura", []);
													oModel.setProperty("/listItemDetalleFactura", []);
													var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
													var vectorDetalleFactura = oModel.getProperty("/listItemDetalleFactura");

													// Cabecera de la Factura
													var varVersionUBL = oModel2.getProperty("/cbc:UBLVersionID");
													var varNumFactura = this.fun_completar_ceros(oModel2.getProperty("/cbc:ID")); //MM-AJUSTES-20250917
													var varFecEmision = oModel2.getProperty("/cbc:IssueDate");
													var varDireccion = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PhysicalLocation/cbc:Description");
													var varEmiRazonSocial = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
													var varNomComercial = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
													var rucEmisor1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/CompanyID");
													var rucEmisor2 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyIdentification/cbc:ID");
													var rucEmisor3 = oModel2.getProperty("/cac:AccountingSupplierParty/cbc:CustomerAssignedAccountID");
													var varRUCEmisor = "";
													if (rucEmisor1.toString().trim() !== "") {
														varRUCEmisor = rucEmisor1;
													} else if (rucEmisor2.toString().trim() !== "") {
														varRUCEmisor = rucEmisor2;
													} else if (rucEmisor3.toString().trim() !== "") {
														varRUCEmisor = rucEmisor3;
													} else {
														varRUCEmisor = "";
													}

													if (varRUCEmisor.trim().toString() === usuarioLogin.trim().toString()) {

														var varDocDeReferencia = "";
														var varDocDeReferencia1 = oModel2.getProperty("/cac:DiscrepancyResponse/cbc:ReferenceID");
														if (varDocDeReferencia1 === "") {
															varDocDeReferencia1 = oModel2.getProperty("/n1:DiscrepancyResponse/n2:ReferenceID");
														}
														var varDocDeReferencia2 = oModel2.getProperty("/cac:BillingReference/cac:InvoiceDocumentReference/cbc:ID");
														if (varDocDeReferencia2 === "") {
															varDocDeReferencia1 = oModel2.getProperty("/n1:BillingReference/n1:InvoiceDocumentReference/n2:ID");
														}
														if (varDocDeReferencia1 === "") {
															varDocDeReferencia = varDocDeReferencia2;
														} else {
															varDocDeReferencia = varDocDeReferencia1;
														}
														oModel.setProperty("/gValorDeReferencia", varDocDeReferencia);

														//if (varRUCEmisor === usuarioLogin) {

														var varCodTipoDoc = oModel2.getProperty("/cbc:InvoiceTypeCode");
														if (varCodTipoDoc.trim() == "") {
															varCodTipoDoc = varValidarTipoDeDocumento;
														}
														//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
														var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
														if (varCodTipoDetraccion !== "") {
															//varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
															varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
															var varTamCodigoDetr = oModel.getProperty("/tblDetraccion").length;
															for (var k = 0; k < varTamCodigoDetr; k++) {
																if (parseInt(oModel.getProperty("/tblDetraccion/" + k + "/NUMTP"), 10) === parseInt(varCodTipoDetraccion, 10)) {
																	var comboDetra = this.getView().byId("idCodigoDetra");
																	var firstItem = comboDetra.getItems()[k];
																	comboDetra.setSelectedItem(firstItem, true);
																}
															}
														} else {
															varCodTipoDetraccion = "-----";
															var comboDetra = this.getView().byId("idCodigoDetra");
															var firstItem = comboDetra.getItems()[0];
															comboDetra.setSelectedItem(firstItem, true);
														}
														var rucReceptor1 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/CompanyID");
														var rucReceptor2 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyIdentification/cbc:ID");
														var rucReceptor3 = oModel2.getProperty("/cac:AccountingCustomerParty/cbc:CustomerAssignedAccountID");
														var varRUCReceptor = "";
														if (rucReceptor1.toString().trim() !== "") {
															varRUCReceptor = rucReceptor1;
														} else if (rucReceptor2.toString().trim() !== "") {
															varRUCReceptor = rucReceptor2;
														} else if (rucReceptor3.toString().trim() !== "") {
															varRUCReceptor = rucReceptor3;
														} else {
															varRUCReceptor = "";
														}
														if (varRUCReceptor === usuarioRuc) {
															var recRazonSocial1 = oModel2.getProperty(
																"/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cbc:RegistrationName");
															var recRazonSocial2 = oModel2.getProperty(
																"/cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
															var varRecRazonSocial = "";
															if (recRazonSocial1.toString().trim() !== "") {
																varRecRazonSocial = recRazonSocial1;
															} else if (recRazonSocial2.toString().trim() !== "") {
																varRecRazonSocial = recRazonSocial2;
															} else {
																varRecRazonSocial = "";
															}

															var varMoneda = oModel2.getProperty("/cbc:DocumentCurrencyCode");

															//////////////////////////////////////////////////////////////////////////7
															var varCabeTotalImporte = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
															var varCabeTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
															var varCabeTotalSinIGV = parseFloat(varCabeTotalImporte, 10) - parseFloat(varCabeTotalIGV, 10);
															var varCabePorcentajeIGV = (parseFloat(varCabeTotalImporte, 10) / parseFloat(varCabeTotalSinIGV, 10) - 1) * 100;
															varCabePorcentajeIGV = varCabePorcentajeIGV.toFixed(0);
															if (isNaN(varCabePorcentajeIGV)) {
																varCabePorcentajeIGV = 0;
															}
															//////////////////////////////////////////////////////////////////////////7

															//var varIGV = "18%";
															var varIGV = varCabePorcentajeIGV + "%";

															var llaveCabeceraFacLabel = [];
															llaveCabeceraFacLabel[0] = "Versión del UBL";
															//		llaveCabeceraFacLabel[1] = "Numeración de la Factura";
															llaveCabeceraFacLabel[1] = "Fecha de Emisión";
															llaveCabeceraFacLabel[2] = "Nombres o Denominación o Razón Social";
															llaveCabeceraFacLabel[3] = "Nombre Comercial";
															llaveCabeceraFacLabel[4] = "Número de RUC";
															llaveCabeceraFacLabel[5] = "Tipo de documento";
															llaveCabeceraFacLabel[6] = "Número de RUC del adquirente o usuario";
															llaveCabeceraFacLabel[7] = "Nombres o Denominación o Razón Social del adquirente o usuario";
															llaveCabeceraFacLabel[8] = "Moneda";
															llaveCabeceraFacLabel[9] = "Tasa de IGV";
															llaveCabeceraFacLabel[10] = "Tipo de detracción";
															llaveCabeceraFacLabel[11] = "Dirección";

															var llaveCabeceraFacValue = [];
															llaveCabeceraFacValue[0] = varVersionUBL;
															//		llaveCabeceraFacValue[1] = varNumFactura;
															llaveCabeceraFacValue[1] = varFecEmision;
															llaveCabeceraFacValue[2] = varEmiRazonSocial;
															llaveCabeceraFacValue[3] = varNomComercial;
															llaveCabeceraFacValue[4] = varRUCEmisor;
															llaveCabeceraFacValue[5] = varCodTipoDoc;
															llaveCabeceraFacValue[6] = varRUCReceptor;
															llaveCabeceraFacValue[7] = varRecRazonSocial;
															llaveCabeceraFacValue[8] = varMoneda;
															llaveCabeceraFacValue[9] = varIGV;
															llaveCabeceraFacValue[10] = varCodTipoDetraccion;
															llaveCabeceraFacValue[11] = varDireccion;

															var llaveCabecera = {};
															for (var i = 0; i < llaveCabeceraFacValue.length; i++) {
																llaveCabecera = {};
																llaveCabecera.label = llaveCabeceraFacLabel[i];
																llaveCabecera.value = llaveCabeceraFacValue[i];
																vectorCabeceraFactura.push(llaveCabecera);
															}
															oModel.setProperty("/pages/0/description", varNumFactura);
															oModel.setProperty("/pages/0/groups/0/elements", vectorCabeceraFactura);

															oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);

															// Detalle de la Factura
															var cont = 1;
															var tamDetalleFactura = 0;
															var realizar = true;
															var texto = "";
															var textoVariable = "";
															var InvoiceLine = oModel2.getProperty("/cac:InvoiceLine");
															var CreditNoteLine = oModel2.getProperty("/cac:CreditNoteLine");
															var DebitNoteLine = oModel2.getProperty("/cac:DebitNoteLine");
															if (InvoiceLine.toString().trim() !== "") {
																texto = "/cac:InvoiceLine";
																textoVariable = "/cbc:InvoicedQuantity";
															} else if (CreditNoteLine.toString().trim() !== "") {
																texto = "/cac:CreditNoteLine";
																textoVariable = "/cbc:CreditedQuantity";
															} else if (DebitNoteLine.toString().trim() !== "") {
																texto = "/cac:DebitNoteLine";
																textoVariable = "/cbc:DebitedQuantity";
															} else {
																realizar = false;
															}

															if (realizar) {
																while (cont === 1) {
																	try {
																		oModel2.getProperty(texto + "/" + tamDetalleFactura + "/cbc:ID");
																		tamDetalleFactura = tamDetalleFactura + 1;
																	} catch (err) {
																		cont = 0;
																	}
																}

																var varPosicion = [];
																var varCodigo = [];
																var varDescripcion = [];
																var varUnidMedida = [];
																var varCantidad = [];
																var varAfectacionIGV = [];
																var varPrecioUnitxItem = [];
																var varPrecioVentaxItem = [];
																var varTotalIGVxItem = [];
																var varValorVentaxItem = [];
																var varValortotalNetoXItem = [];
																var varValorPorcentajeIGV = [];

																var llaveDetalle = {};
																var valor1Codigo = "";
																var valor2Codigo = "";
																var descripcionTotal = "";
																var var1PorcentajeVal = "";
																var var2PorcentajeVal = "";
																for (var j = 0; j < tamDetalleFactura; j++) {
																	llaveDetalle = {};

																	varPosicion[j] = oModel2.getProperty(texto + "/" + j + "/cbc:ID");

																	valor1Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:SellersItemIdentification/cbc:ID");
																	valor2Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Value");
																	if (valor1Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor1Codigo;
																	} else if (valor2Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor2Codigo;
																	} else {
																		varCodigo[j] = "";
																	}

																	varDescripcion[j] = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
																	descripcionTotal = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
																	if (descripcionTotal.toString().trim() !== "") {
																		varDescripcion[j] = varDescripcion[j] + " - " + descripcionTotal;
																	}

																	varUnidMedida[j] = oModel2.getProperty(texto + "/" + j + textoVariable + "/@unitCode");
																	varCantidad[j] = oModel2.getProperty(texto + "/" + j + textoVariable);
																	varAfectacionIGV[j] = oModel2.getProperty(texto + "/" + j +
																		"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
																	varPrecioUnitxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
																	varPrecioVentaxItem[j] = oModel2.getProperty(texto + "/" + j +
																		"/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
																	varTotalIGVxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
																	varValorVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
																	varValortotalNetoXItem[j] = parseFloat(varTotalIGVxItem[j], 10) + parseFloat(varValorVentaxItem[j], 10);

																	var1PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
																	var2PorcentajeVal = oModel2.getProperty(texto + "/" + j +
																		"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
																	if (var1PorcentajeVal.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var1PorcentajeVal;
																	} else if (var2PorcentajeVal.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var2PorcentajeVal;
																	} else {
																		varValorPorcentajeIGV[j] = "0.00";
																	}

																	llaveDetalle.clistItemDetalleFacturaPosicion = varPosicion[j];
																	llaveDetalle.clistItemDetalleFacturaEstado = "Sin Asignar";
																	llaveDetalle.clistItemDetalleFacturaCodigo = varCodigo[j];
																	llaveDetalle.clistItemDetalleFacturaDescripcion = varDescripcion[j].substring(0, 99);
																	llaveDetalle.clistItemDetalleFacturaUniMedida = varUnidMedida[j];
																	llaveDetalle.clistItemDetalleFacturaCantidad = varCantidad[j];
																	llaveDetalle.clistItemDetalleFacturaAfectacionIGV = varAfectacionIGV[j];
																	llaveDetalle.clistItemDetalleFacturaPreUnixItem = varPrecioUnitxItem[j];
																	llaveDetalle.clistItemDetalleFacturaPreVenxItem = varPrecioVentaxItem[j];
																	llaveDetalle.clistItemDetalleFacturaTotIGVxItem = varTotalIGVxItem[j];
																	llaveDetalle.clistItemDetalleFacturaValorVenxItem = varValorVentaxItem[j];
																	llaveDetalle.clistItemDetalleFacturaTotal = "0";
																	//var obValconIGV = parseFloat(varValorVentaxItem[j]) * 1.18;
																	var obValconIGV = parseFloat(varValorVentaxItem[j]) * (parseFloat(varValorPorcentajeIGV[j], 10) / 100 + 1);
																	llaveDetalle.clistItemDetalleFacturaValortotalNetoXItem = obValconIGV.toFixed(2);
																	llaveDetalle.clistItemsOrdenCompra = [];

																	vectorDetalleFactura.push(llaveDetalle);
																}

																oModel.setProperty("/listItemDetalleFactura", vectorDetalleFactura);

																// Resultados del Detalle de la Factura
																var varTotalDescuentos = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
																var varTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
																var varImporteTotal = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");

																this.getView().byId("idTotalDescuentos").setValue("     " + varTotalDescuentos);
																this.getView().byId("idTotalIGV").setValue("     " + varTotalIGV);
																this.getView().byId("idImporteTotal").setValue("     " + varImporteTotal);
																var varTotatlSinIGV = parseFloat(varImporteTotal, 10) - parseFloat(varTotalIGV, 10);
																oModel.setProperty("/valGlobalImporteTotalIGV", varTotatlSinIGV.toFixed(2));

																// Validar la Factura con la Orden de Compra

																sap.m.MessageToast.show("Se realizó la carga XML.");
																this.validarSunat();
																// Validar Documentos Adjuntos
																var varTblTam = oModel.getProperty("/listTablaDocumentos").length;
																if (varTblTam === 0) {
																	this.getView().byId("idValidacionDoc").setText("Se requiere asignar todos los Documentos Sustentos de la factura.");
																	this.getView().byId("idValidacionDoc").setType("Warning");
																	this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
																} else {
																	this.getView().byId("idFacturar").setEnabled(true);
																}
																this.getView().byId("idAnadirDocSus").setEnabled(true);

																this.verificarAsignaciónPosFactura();
															} else {
																sap.m.MessageToast.show("No se pudo realizar la carga de los items del XML.");

															}
														} else {
															var dialog = new sap.m.Dialog({
																title: varRUCReceptor + " - " + usuarioRuc,
																type: "Message",
																state: "Warning",
																content: new sap.m.Text({
																	text: "El número de RUC no corresponde con el del RUC de la empresa."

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
													} else {
														this.limpiarPantalla();
														var dialog = new sap.m.Dialog({
															//title: varRUCEmisor + " - " + usuarioLogin,
															title: "Error",
															type: "Message",
															state: "Error",
															content: new sap.m.Text({

																//text: "El número de RUC del usuario no corresponde con el del RUC del proveedor."
																text: "El número de RUC " + varRUCEmisor +
																	" del proveedor que indica la factura no corresponde con su número de RUC " +
																	usuarioLogin + "."
															}),
															beginButton: new sap.m.Button({
																text: "Aceptar",
																type: "Transparent",
																press: function () {
																	dialog.close();
																	dialog.destroy();

																}.bind(this)
															}),
															afterClose: function () {
																dialog.destroy();
															}
														});

														dialog.open();
													}
													/*} else {
														var dialog = new sap.m.Dialog({
															title: varRUCEmisor + " - " + usuarioLogin,
															type: "Message",
															state: "Warning",
															content: new sap.m.Text({
		
																text: "El número de RUC del usuario no corresponde con el del RUC del proveedor."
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
													}*/
													////////////////////////////////////////////////////////////////////////
												
											} else if (varValidarTipoDeDocumento === "08") {
												if (lenghtV === 0) {
													////////////////////////////////////////////////////////////////////////
													oModel.setProperty("/listItemCabeceraFactura", []);
													oModel.setProperty("/listItemDetalleFactura", []);
													var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
													var vectorDetalleFactura = oModel.getProperty("/listItemDetalleFactura");

													// Cabecera de la Factura
													var varVersionUBL = oModel2.getProperty("/cbc:UBLVersionID");
													var varNumFactura = this.fun_completar_ceros(oModel2.getProperty("/cbc:ID")); //MM-AJUSTES-20250917
													var varFecEmision = oModel2.getProperty("/cbc:IssueDate");
													var varDireccion = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PhysicalLocation/cbc:Description");
													var varEmiRazonSocial = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
													var varNomComercial = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
													var rucEmisor1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/CompanyID");
													var rucEmisor2 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyIdentification/cbc:ID");
													var rucEmisor3 = oModel2.getProperty("/cac:AccountingSupplierParty/cbc:CustomerAssignedAccountID");
													var varRUCEmisor = "";
													if (rucEmisor1.toString().trim() !== "") {
														varRUCEmisor = rucEmisor1;
													} else if (rucEmisor2.toString().trim() !== "") {
														varRUCEmisor = rucEmisor2;
													} else if (rucEmisor3.toString().trim() !== "") {
														varRUCEmisor = rucEmisor3;
													} else {
														varRUCEmisor = "";
													}
													//if (varRUCEmisor === usuarioLogin) {

													var varCodTipoDoc = "08";
													//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
													var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
													if (varCodTipoDetraccion !== "") {
														//varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
														varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
														var varTamCodigoDetr = oModel.getProperty("/codigoDetr").length;
														for (var k = 0; k < varTamCodigoDetr; k++) {
															if (parseInt(oModel.getProperty("/codigoDetr/" + k + "/codigo"), 10) === parseInt(varCodTipoDetraccion, 10)) {
																var comboDetra = this.getView().byId("idCodigoDetra");
																var firstItem = comboDetra.getItems()[k];
																comboDetra.setSelectedItem(firstItem, true);
															}
														}
													} else {
														varCodTipoDetraccion = "-----";
														var comboDetra = this.getView().byId("idCodigoDetra");
														var firstItem = comboDetra.getItems()[0];
														comboDetra.setSelectedItem(firstItem, true);
													}
													var rucReceptor1 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/CompanyID");
													var rucReceptor2 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyIdentification/cbc:ID");
													var rucReceptor3 = oModel2.getProperty("/cac:AccountingCustomerParty/cbc:CustomerAssignedAccountID");
													var varRUCReceptor = "";
													if (rucReceptor1.toString().trim() !== "") {
														varRUCReceptor = rucReceptor1;
													} else if (rucReceptor2.toString().trim() !== "") {
														varRUCReceptor = rucReceptor2;
													} else if (rucReceptor3.toString().trim() !== "") {
														varRUCReceptor = rucReceptor3;
													} else {
														varRUCReceptor = "";
													}
													if (varRUCReceptor === usuarioRuc) {
														var recRazonSocial1 = oModel2.getProperty(
															"/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cbc:RegistrationName");
														var recRazonSocial2 = oModel2.getProperty(
															"/cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
														var varRecRazonSocial = "";
														if (recRazonSocial1.toString().trim() !== "") {
															varRecRazonSocial = recRazonSocial1;
														} else if (recRazonSocial2.toString().trim() !== "") {
															varRecRazonSocial = recRazonSocial2;
														} else {
															varRecRazonSocial = "";
														}

														var varMoneda = oModel2.getProperty("/cbc:DocumentCurrencyCode");

														//////////////////////////////////////////////////////////////////////////7
														var varCabeTotalImporte = oModel2.getProperty("/cac:RequestedMonetaryTotal/cbc:PayableAmount");

														var varCabeTotalIGV = "";
														var varCabeTotalIGV1 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
														var varCabeTotalIGV2 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
														if (varCabeTotalIGV1.toString().trim() !== "") {
															varCabeTotalIGV = varCabeTotalIGV1;
														} else if (varCabeTotalIGV2.toString().trim() !== "") {
															varCabeTotalIGV = varCabeTotalIGV2;
														}

														var varCabeTotalSinIGV = parseFloat(varCabeTotalImporte, 10) - parseFloat(varCabeTotalIGV, 10);
														var varCabePorcentajeIGV = (parseFloat(varCabeTotalImporte, 10) / parseFloat(varCabeTotalSinIGV, 10) - 1) * 100;
														varCabePorcentajeIGV = varCabePorcentajeIGV.toFixed(0);
														if (isNaN(varCabePorcentajeIGV)) {
															varCabePorcentajeIGV = 0;
														}
														//////////////////////////////////////////////////////////////////////////7

														//var varIGV = "18%";
														var varIGV = varCabePorcentajeIGV + "%";

														var llaveCabeceraFacLabel = [];
														llaveCabeceraFacLabel[0] = "Versión del UBL";
														//		llaveCabeceraFacLabel[1] = "Numeración de la Factura";
														llaveCabeceraFacLabel[1] = "Fecha de Emisión";
														llaveCabeceraFacLabel[2] = "Nombres o Denominación o Razón Social";
														llaveCabeceraFacLabel[3] = "Nombre Comercial";
														llaveCabeceraFacLabel[4] = "Número de RUC";
														llaveCabeceraFacLabel[5] = "Tipo de documento";
														llaveCabeceraFacLabel[6] = "Número de RUC del adquirente o usuario";
														llaveCabeceraFacLabel[7] = "Nombres o Denominación o Razón Social del adquirente o usuario";
														llaveCabeceraFacLabel[8] = "Moneda";
														llaveCabeceraFacLabel[9] = "Tasa de IGV";
														llaveCabeceraFacLabel[10] = "Tipo de detracción";
														llaveCabeceraFacLabel[11] = "Dirección";

														var llaveCabeceraFacValue = [];
														llaveCabeceraFacValue[0] = varVersionUBL;
														//		llaveCabeceraFacValue[1] = varNumFactura;
														llaveCabeceraFacValue[1] = varFecEmision;
														llaveCabeceraFacValue[2] = varEmiRazonSocial;
														llaveCabeceraFacValue[3] = varNomComercial;
														llaveCabeceraFacValue[4] = varRUCEmisor;
														llaveCabeceraFacValue[5] = varCodTipoDoc;
														llaveCabeceraFacValue[6] = varRUCReceptor;
														llaveCabeceraFacValue[7] = varRecRazonSocial;
														llaveCabeceraFacValue[8] = varMoneda;
														llaveCabeceraFacValue[9] = varIGV;
														llaveCabeceraFacValue[10] = varCodTipoDetraccion;
														llaveCabeceraFacValue[11] = varDireccion;

														var llaveCabecera = {};
														for (var i = 0; i < llaveCabeceraFacValue.length; i++) {
															llaveCabecera = {};
															llaveCabecera.label = llaveCabeceraFacLabel[i];
															llaveCabecera.value = llaveCabeceraFacValue[i];
															vectorCabeceraFactura.push(llaveCabecera);
														}
														oModel.setProperty("/pages/0/description", varNumFactura);
														oModel.setProperty("/pages/0/groups/0/elements", vectorCabeceraFactura);

														oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);

														// Detalle de la Factura
														var cont = 1;
														var tamDetalleFactura = 0;
														var realizar = true;
														var texto = "";
														var textoVariable = "";
														var InvoiceLine = oModel2.getProperty("/cac:InvoiceLine");
														var CreditNoteLine = oModel2.getProperty("/cac:CreditNoteLine");
														var DebitNoteLine = oModel2.getProperty("/cac:DebitNoteLine");
														if (InvoiceLine.toString().trim() !== "") {
															texto = "/cac:InvoiceLine";
															textoVariable = "/cbc:InvoicedQuantity";
														} else if (CreditNoteLine.toString().trim() !== "") {
															texto = "/cac:CreditNoteLine";
															textoVariable = "/cbc:CreditedQuantity";
														} else if (DebitNoteLine.toString().trim() !== "") {
															texto = "/cac:DebitNoteLine";
															textoVariable = "/cbc:DebitedQuantity";
														} else {
															realizar = false;
														}

														if (realizar) {
															while (cont === 1) {
																try {
																	oModel2.getProperty(texto + "/" + tamDetalleFactura + "/cbc:ID");
																	tamDetalleFactura = tamDetalleFactura + 1;
																} catch (err) {
																	cont = 0;
																}
															}

															var varPosicion = [];
															var varCodigo = [];
															var varDescripcion = [];
															var varUnidMedida = [];
															var varCantidad = [];
															var varAfectacionIGV = [];
															var varPrecioUnitxItem = [];
															var varPrecioVentaxItem = [];
															var varTotalIGVxItem = [];
															var varValorVentaxItem = [];
															var varValortotalNetoXItem = [];
															var varValorPorcentajeIGV = [];

															var llaveDetalle = {};
															var valor1Codigo = "";
															var valor2Codigo = "";
															var descripcionTotal = "";
															var var1PorcentajeVal = "";
															var var2PorcentajeVal = "";
															for (var j = 0; j < tamDetalleFactura; j++) {
																llaveDetalle = {};

																varPosicion[j] = oModel2.getProperty(texto + "/" + j + "/cbc:ID");

																valor1Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:SellersItemIdentification/cbc:ID");
																valor2Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Value");
																if (valor1Codigo.toString().trim() !== "") {
																	varCodigo[j] = valor1Codigo;
																} else if (valor2Codigo.toString().trim() !== "") {
																	varCodigo[j] = valor2Codigo;
																} else {
																	varCodigo[j] = "";
																}

																varDescripcion[j] = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
																descripcionTotal = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
																if (descripcionTotal.toString().trim() !== "") {
																	varDescripcion[j] = varDescripcion[j] + " - " + descripcionTotal;
																}

																varUnidMedida[j] = oModel2.getProperty(texto + "/" + j + textoVariable + "/@unitCode");
																varCantidad[j] = oModel2.getProperty(texto + "/" + j + textoVariable);
																varAfectacionIGV[j] = oModel2.getProperty(texto + "/" + j +
																	"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
																varPrecioUnitxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
																varPrecioVentaxItem[j] = oModel2.getProperty(texto + "/" + j +
																	"/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
																varTotalIGVxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
																varValorVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
																varValortotalNetoXItem[j] = parseFloat(varTotalIGVxItem[j], 10) + parseFloat(varValorVentaxItem[j], 10);

																var1PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
																var2PorcentajeVal = oModel2.getProperty(texto + "/" + j +
																	"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
																if (var1PorcentajeVal.toString().trim() !== "") {
																	varValorPorcentajeIGV[j] = var1PorcentajeVal;
																} else if (var2PorcentajeVal.toString().trim() !== "") {
																	varValorPorcentajeIGV[j] = var2PorcentajeVal;
																} else {
																	varValorPorcentajeIGV[j] = "0.00";
																}

																llaveDetalle.clistItemDetalleFacturaPosicion = varPosicion[j];
																llaveDetalle.clistItemDetalleFacturaEstado = "Sin Asignar";
																llaveDetalle.clistItemDetalleFacturaCodigo = varCodigo[j];
																llaveDetalle.clistItemDetalleFacturaDescripcion = varDescripcion[j].substring(0, 99);
																llaveDetalle.clistItemDetalleFacturaUniMedida = varUnidMedida[j];
																llaveDetalle.clistItemDetalleFacturaCantidad = varCantidad[j];
																llaveDetalle.clistItemDetalleFacturaAfectacionIGV = varAfectacionIGV[j];
																llaveDetalle.clistItemDetalleFacturaPreUnixItem = varPrecioUnitxItem[j];
																llaveDetalle.clistItemDetalleFacturaPreVenxItem = varPrecioVentaxItem[j];
																llaveDetalle.clistItemDetalleFacturaTotIGVxItem = varTotalIGVxItem[j];
																llaveDetalle.clistItemDetalleFacturaValorVenxItem = varValorVentaxItem[j];
																llaveDetalle.clistItemDetalleFacturaTotal = "0";
																//var obValconIGV = parseFloat(varValorVentaxItem[j]) * 1.18;
																var obValconIGV = parseFloat(varValorVentaxItem[j]) * (parseFloat(varValorPorcentajeIGV[j], 10) / 100 + 1);
																llaveDetalle.clistItemDetalleFacturaValortotalNetoXItem = obValconIGV.toFixed(2);
																llaveDetalle.clistItemsOrdenCompra = [];

																vectorDetalleFactura.push(llaveDetalle);
															}

															oModel.setProperty("/listItemDetalleFactura", vectorDetalleFactura);

															// Resultados del Detalle de la Factura
															var varTotalDescuentos = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
															if (varTotalDescuentos.toString().trim() === "") {
																varTotalDescuentos = "0.00";
															}

															var varTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
															var varImporteTotal = oModel2.getProperty("/cac:RequestedMonetaryTotal/cbc:PayableAmount");

															this.getView().byId("idTotalDescuentos").setValue("     " + varTotalDescuentos);
															this.getView().byId("idTotalIGV").setValue("     " + varTotalIGV);
															this.getView().byId("idImporteTotal").setValue("     " + varImporteTotal);

															// Validar la Factura con la Orden de Compra

															sap.m.MessageToast.show("Se realizó la carga XML.");
															this.validarSunat();
															// Validar Documentos Adjuntos
															var varTblTam = oModel.getProperty("/listTablaDocumentos").length;
															if (varTblTam === 0) {
																this.getView().byId("idValidacionDoc").setText("Se requiere asignar todos los Documentos Sustentos de la factura.");
																this.getView().byId("idValidacionDoc").setType("Warning");
																this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
															} else {
																this.getView().byId("idFacturar").setEnabled(true);
															}
															this.getView().byId("idAnadirDocSus").setEnabled(true);

															this.verificarAsignaciónPosFactura();
														} else {
															sap.m.MessageToast.show("No se pudo realizar la carga de los items del XML.");

														}
													} else {
														var dialog = new sap.m.Dialog({
															title: varRUCReceptor + " - " + usuarioRuc,
															type: "Message",
															state: "Warning",
															content: new sap.m.Text({
																text: "El número de RUC no corresponde con el del RUC de la empresa."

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
													/*} else {
														var dialog = new sap.m.Dialog({
															title: varRUCEmisor + " - " + usuarioLogin,
															type: "Message",
															state: "Warning",
															content: new sap.m.Text({
		
																text: "El número de RUC del usuario no corresponde con el del RUC del proveedor."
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
													}*/
													////////////////////////////////////////////////////////////////////////
												} else {
													this.getView().setBusy(false);
													var dialogValDocIns = new sap.m.Dialog({
														title: "Error factura",
														type: "Message",
														state: "Error",
														icon: "sap-icon://error",
														content: new sap.m.Text({
															text: "La factura " + varNumFacturaValid + " que se intenta ingresar ya ha sido registrada."
														}),
														beginButton: new sap.m.Button({
															text: "Aceptar",
															press: function () {
																dialogValDocIns.close();
																dialogValDocIns.destroy();
															}
														}),
														afterClose: function () {
															dialogValDocIns.destroy();
														}
													});
													dialogValDocIns.open();
												}
											} else {
												this.getView().setBusy(false);
												var dialogValTipFac = new sap.m.Dialog({
													title: "Error factura",
													type: "Message",
													state: "Error",
													icon: "sap-icon://error",
													content: new sap.m.Text({
														text: "La Factura que se Intenta Ingresar no es un tipo Factura(01) o Nota de débito(08)"
													}),
													beginButton: new sap.m.Button({
														text: "Aceptar",
														press: function () {
															dialogValTipFac.close();
															dialogValTipFac.destroy();
														}
													}),
													afterClose: function () {
														dialogValTipFac.destroy();
													}
												});
												dialogValTipFac.open();
											}


								} else {
									var dialog = new sap.m.Dialog({
										title: "Mensaje de error",
										type: "Message",
										state: "Warning",
										icon: "sap-icon://error",
										content: new sap.m.Text({
											text: "No existe forma de pago a esta factura."
										}),
										beginButton: new sap.m.Button({
											text: "Aceptar",
											press: function () {
												dialog.close();
												dialog.destroy();
											}.bind(this)
										}),
										afterClose: function () {
											dialog.destroy();
										}
									});
									dialog.open();
								}
							} else {
								var dialog = new sap.m.Dialog({
									title: "Mensaje de error",
									type: "Message",
									state: "Warning",
									icon: "sap-icon://error",
									content: new sap.m.Text({
										text: "Factura no aceptada, sólo se aceptan facturas emitidas desde " + this.obtenerFechaMenos7Dias()
									}),
									beginButton: new sap.m.Button({
										text: "Aceptar",
										press: function () {
											dialog.close();
											dialog.destroy();
										}.bind(this)
									}),
									afterClose: function () {
										dialog.destroy();
									}
								});
								dialog.open();
							}
							////////////////////////////////////////////////////////////////////////

						} catch (err) {
							oModel.setProperty("/listItemDetalleFactura", []);
							this.verificarAsignaciónPosFactura();

						}
					}.bind(this);
					reader.readAsText(file);
					this.getView().setBusy(false);
				} else {
					this.getView().setBusy(false);
				}
			} catch (err) {
				var dialog9 = new sap.m.Dialog({ //20250925
					title: "Error",
					type: "Message",
					state: "Error",
					icon: "sap-icon://error",
					content: new sap.m.Text({
						text: "La nomenclatura del XML no cumple con el formato esperado. Por favor, corrija la nomenclatura y vuelva a intentarlo."
					}),
					beginButton: new sap.m.Button({
						text: "Aceptar",
						press: function () {
							dialog9.close();
							dialog9.destroy();
						}.bind(this)
					}),
					afterClose: function () {
						dialog9.destroy();
					}
				});
				dialog9.open();
				this.getView().setBusy(false);
			}
		},

		efectuarCargaFileXML2: function () {
			var oModel = this.getView().getModel("myParam");
			var usuarioLogin = oModel.getProperty("/usuarioLogin");
			var usuarioRuc = oModel.getProperty("/usuarioRuc");
			var file = sap.ui.getCore()._file;
			oModel.setProperty("/listOrdenCompraSelect", []);
			oModel.setProperty("/listItemDetalleFactura", []);
			oModel.setProperty("/listErrores", []);
			oModel.setProperty("/listSDocumentosSustentos", []); //20250925
			this.getView().setBusy(true);
			this.getView().byId("idFacturar").setEnabled(false);

			try {
				if (file && window.FileReader) {
					var fechaUsu = new Date();
					var dia = fechaUsu.getDate();
					var mes = fechaUsu.getMonth() + 1;
					var minutos = fechaUsu.getMinutes();
					var segundos = fechaUsu.getSeconds();
					dia = dia.toString();
					mes = mes.toString();
					minutos = minutos.toString();
					segundos = segundos.toString();
					if (dia.length === 1) {
						dia = "0" + dia;
					}
					if (mes.length === 1) {
						mes = "0" + mes;
					}
					if (minutos.length === 1) {
						minutos = "0" + minutos;
					}
					if (segundos.length === 1) {
						segundos = "0" + segundos;
					}
					var dateUsu = fechaUsu.getFullYear() + '/' + mes + '/' + dia;
					var timeUsu = fechaUsu.getHours() + ":" + minutos + ":" + segundos;

					var oFileUploader = this.getView().byId("idXML");

					var file = jQuery.sap.domById(oFileUploader.getId() + "-fu").files[0];
					this.fileGlobal = file;
					var objeto = {};
					objeto.file = file;
					var calculo = file.size / 1024;
					calculo = calculo.toFixed(2);
					var fecha = file.lastModifiedDate;
					var diaFile = fecha.getDate();
					var mesFile = fecha.getMonth() + 1;
					var minutosFile = fecha.getMinutes();
					var segundosFile = fecha.getSeconds();
					diaFile = diaFile.toString();
					mesFile = mesFile.toString();
					minutosFile = minutosFile.toString();
					segundosFile = segundosFile.toString();
					if (diaFile.length === 1) {
						diaFile = "0" + diaFile;
					}
					if (mesFile.length === 1) {
						mesFile = "0" + mesFile;
					}
					if (minutosFile.length === 1) {
						minutosFile = "0" + minutosFile;
					}
					if (segundosFile.length === 1) {
						segundosFile = "0" + segundosFile;
					}
					var date = fecha.getFullYear() + '/' + mesFile + '/' + diaFile;
					var time = fecha.getHours() + ":" + minutosFile + ":" + segundosFile;

					objeto.fecha = date;
					objeto.hora = time;
					objeto.fechaUsu = dateUsu;
					objeto.horaUsu = timeUsu;
					objeto.tamano = calculo;
					objeto.nombreUsu = file.name;
					objeto.estado = "Cargado";
					oModel.setProperty("/documentoXML", objeto);
					this.funDatosXMLInsertado();
					var reader = new FileReader();
					reader.onload = function (evn) {
						try {
							var strCSV = evn.target.result; //string in CSV 
							var oModel2 = new sap.ui.model.xml.XMLModel();
							oModel2.setXML(strCSV);
							var sunatUsuario = oModel.getProperty("/sunatUsuario");
							var sunatContrasena = oModel.getProperty("/sunatContrasena");
							var varNumFacturaValid = this.fun_completar_ceros(oModel2.getProperty("/cbc:ID")); //MM-AJUSTES-20250917

							var varValidarTipoDeDocumento = oModel2.getProperty("/cbc:InvoiceTypeCode");
							if (this.fun_verificar_documento_devito(objeto.nombreUsu)) {
								varValidarTipoDeDocumento = "08";
								window.glbValidarTipoDeDocumento = "08";
							}
							if (this.fun_verificar_documento_devito01(objeto.nombreUsu)) {
								varValidarTipoDeDocumento = "01";
								window.glbValidarTipoDeDocumento = "01";
							}
							if (this.fun_verificar_documento_devito07(objeto.nombreUsu)) {
								varValidarTipoDeDocumento = "07";
								window.glbValidarTipoDeDocumento = "07";
							}
							var varValidarImporteTotal = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
							var varValidarMoneda2 = oModel2.getProperty("/cbc:DocumentCurrencyCode");
							var varTipoDeMoneda = "";
							if (varValidarMoneda2 === "USD") {
								varTipoDeMoneda = "1.000";
							} else {
								varTipoDeMoneda = "3.500";
							}

							//MM-AJUSTES-20250603
							var varCodTipoDoc = "";
							var varCodTipoDoc1 = oModel2.getProperty("/cbc:InvoiceTypeCode");
							var varCodTipoDoc2 = oModel2.getProperty("/n4:InvoiceTypeCode");
							var varCodTipoDoc3 = oModel2.getProperty("/n2:InvoiceTypeCode");
							if (varCodTipoDoc1 !== "") {
								varCodTipoDoc = varCodTipoDoc1;
							} else if (varCodTipoDoc2 !== "") {
								varCodTipoDoc = varCodTipoDoc2;
							} else if (varCodTipoDoc3 !== "") {
								varCodTipoDoc = varCodTipoDoc3;
							}
							//MM-AJUSTES-20250603

							/* var varMatrizDiasHabiles = oModel.getProperty("/listTablasODataDiasHabiles");
							var varOpcionValidarFacturaFechaEmision = "";
							if (varMatrizDiasHabiles[0].ESTADO === "X") {
								var varFecEmisionValidarFactura = oModel2.getProperty("/cbc:IssueDate");
								varOpcionValidarFacturaFechaEmision = this.validarFacturaFechaEmision(varFecEmisionValidarFactura);
							} else {
								varOpcionValidarFacturaFechaEmision = "S";
							} */

							//Begin I@MM-24/12/2021-Ticket-2021-525
							var varVersionFormaPagoValidar = "";
							if (this.fun_verificar_documento_devito(objeto.nombreUsu)) {
								varVersionFormaPagoValidar = "nota";
							}
							else if (this.fun_verificar_documento_devito01(objeto.nombreUsu)) {
								varVersionFormaPagoValidar = "factura";
							}
							else if (this.fun_verificar_documento_devito07(objeto.nombreUsu)) {
								varVersionFormaPagoValidar = "nota";
							} else {
								varVersionFormaPagoValidar = "";
								var varVersionFormaPagoValidar1 = oModel2.getProperty("/cac:PaymentTerms/0/cbc:PaymentMeansID");
								console.log(varVersionFormaPagoValidar1);
								if (varVersionFormaPagoValidar1 !== "") {
									varVersionFormaPagoValidar = varVersionFormaPagoValidar1;
								}
							}
							//End I@MM-24/12/2021-Ticket-2021-525

							//Begin I@MM-16/12/2021-Ticket-2021-999
							/* var varMatrizDiasCalendario = oModel.getProperty("/listTablasODataDiasCalendario");
							console.log(varMatrizDiasCalendario);
							var varOpcionValidarFacturaFechaEmisionDC = "";
							if (varMatrizDiasCalendario[0].ESTADO === "X") {

								var varFecEmisionValidarFacturaDC = "";
								var varFecEmisionValidarFacturaDC1 = oModel2.getProperty("/cbc:IssueDate");
								var varFecEmisionValidarFacturaDC2 = oModel2.getProperty("/n2:IssueDate");
								if (varFecEmisionValidarFacturaDC1 !== "") {
									varFecEmisionValidarFacturaDC = varFecEmisionValidarFacturaDC1;
								} else if (varFecEmisionValidarFacturaDC2 !== "") {
									varFecEmisionValidarFacturaDC = varFecEmisionValidarFacturaDC2;
								}

								varOpcionValidarFacturaFechaEmisionDC = this.validarFacturaFechaEmisionDC(varFecEmisionValidarFacturaDC);
							} else {
								varOpcionValidarFacturaFechaEmisionDC = "S";
							}
							console.log(varOpcionValidarFacturaFechaEmisionDC); */
							//End I@MM-16/12/2021-Ticket-2021-999

							////////////////////////////////////////////////////////////////////////
							var varOpcionValidarFacturaFechaEmision = true;
							if (this.varEstadoSunat1 === "X") {
								var varFecEmisionValidarFactura = ""; //20251128
								var varFecEmisionValidarFactura1 = oModel2.getProperty("/cbc:IssueDate"); //20251128
								var varFecEmisionValidarFactura2 = oModel2.getProperty("/n2:IssueDate"); //20251128
								if (varFecEmisionValidarFactura1 !== "") { //20251128
									varFecEmisionValidarFactura = varFecEmisionValidarFactura1;
								} else if (varFecEmisionValidarFactura2 !== "") {
									varFecEmisionValidarFactura = varFecEmisionValidarFactura2;
								}
								varOpcionValidarFacturaFechaEmision = this.validarFacturaFechaEmision(varFecEmisionValidarFactura); //20251128
							}
							console.log("varOpcionValidarFacturaFechaEmision: " + varOpcionValidarFacturaFechaEmision)

							var filtersValDocIns = [];
							var filterValDocIns;
							filterValDocIns = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, usuarioLogin);
							filtersValDocIns.push(filterValDocIns);
							filterValDocIns = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, this.varRucDeLaEmpresa);
							filtersValDocIns.push(filterValDocIns);
							filterValDocIns = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, varNumFacturaValid);
							filtersValDocIns.push(filterValDocIns);
							//var urlValDocIns = "/odatabnv/odata2.svc/";
							var urlValDocIns = "" + this.varTableURL + "/";
							var oModelValDocIns = new sap.ui.model.odata.v2.ODataModel(urlValDocIns, true);
							//oModelValDocIns.read("/T_FACs?$format=json", {
							if (varOpcionValidarFacturaFechaEmision) {
								if (varVersionFormaPagoValidar !== "") { //I@MM-24/12/2021-Ticket-2021-525

									/*oModelValDocIns.read("/" + this.varTableT_FAC + "?$format=json", {
										filters: filtersValDocIns,*/

									// PARAMETRO SOLO PARA ADMIN
									let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
									let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

									$.ajax({//MM-AJUSTES-20250603
										type: "GET",
										cache: false,
										url: "/cpdb2/getValDoc.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&REF=" + varCodTipoDoc + "-" + varNumFacturaValid + "&USR=" + oModel.getProperty("/listTblOdataUsuarioPrincipal") + o_param_tipo_de_usuario,
										success: function (response) {

											if (varValidarTipoDeDocumento === "01" || varValidarTipoDeDocumento === "07") {
												if (response === "El documento aún no sido registrado.") {
													////////////////////////////////////////////////////////////////////////
													oModel.setProperty("/listItemCabeceraFactura", []);
													oModel.setProperty("/listItemDetalleFactura", []);
													var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
													var vectorDetalleFactura = oModel.getProperty("/listItemDetalleFactura");

													// Cabecera de la Factura
													var varVersionUBL = oModel2.getProperty("/cbc:UBLVersionID");
													var varNumFactura = this.fun_completar_ceros(oModel2.getProperty("/cbc:ID")); //MM-AJUSTES-20250917
													var varFecEmision = oModel2.getProperty("/cbc:IssueDate");
													var varDireccion = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PhysicalLocation/cbc:Description");
													var varEmiRazonSocial = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
													var varNomComercial = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
													var rucEmisor1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/CompanyID");
													var rucEmisor2 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyIdentification/cbc:ID");
													var rucEmisor3 = oModel2.getProperty("/cac:AccountingSupplierParty/cbc:CustomerAssignedAccountID");
													var varRUCEmisor = "";
													if (rucEmisor1.toString().trim() !== "") {
														varRUCEmisor = rucEmisor1;
													} else if (rucEmisor2.toString().trim() !== "") {
														varRUCEmisor = rucEmisor2;
													} else if (rucEmisor3.toString().trim() !== "") {
														varRUCEmisor = rucEmisor3;
													} else {
														varRUCEmisor = "";
													}

													if (varRUCEmisor.trim().toString() === usuarioLogin.trim().toString()) {

														var varDocDeReferencia = "";
														var varDocDeReferencia1 = oModel2.getProperty("/cac:DiscrepancyResponse/cbc:ReferenceID");
														if (varDocDeReferencia1 === "") {
															varDocDeReferencia1 = oModel2.getProperty("/n1:DiscrepancyResponse/n2:ReferenceID");
														}
														var varDocDeReferencia2 = oModel2.getProperty("/cac:BillingReference/cac:InvoiceDocumentReference/cbc:ID");
														if (varDocDeReferencia2 === "") {
															varDocDeReferencia1 = oModel2.getProperty("/n1:BillingReference/n1:InvoiceDocumentReference/n2:ID");
														}
														if (varDocDeReferencia1 === "") {
															varDocDeReferencia = varDocDeReferencia2;
														} else {
															varDocDeReferencia = varDocDeReferencia1;
														}
														oModel.setProperty("/gValorDeReferencia", varDocDeReferencia);

														//if (varRUCEmisor === usuarioLogin) {

														var varCodTipoDoc = oModel2.getProperty("/cbc:InvoiceTypeCode");
														if (varCodTipoDoc.trim() == "") {
															varCodTipoDoc = varValidarTipoDeDocumento;
														}
														//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
														var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
														if (varCodTipoDetraccion !== "") {
															//varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
															varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
															var varTamCodigoDetr = oModel.getProperty("/tblDetraccion").length;
															for (var k = 0; k < varTamCodigoDetr; k++) {
																if (parseInt(oModel.getProperty("/tblDetraccion/" + k + "/NUMTP"), 10) === parseInt(varCodTipoDetraccion, 10)) {
																	var comboDetra = this.getView().byId("idCodigoDetra");
																	var firstItem = comboDetra.getItems()[k];
																	comboDetra.setSelectedItem(firstItem, true);
																}
															}
														} else {
															varCodTipoDetraccion = "-----";
															var comboDetra = this.getView().byId("idCodigoDetra");
															var firstItem = comboDetra.getItems()[0];
															comboDetra.setSelectedItem(firstItem, true);
														}
														var rucReceptor1 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/CompanyID");
														var rucReceptor2 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyIdentification/cbc:ID");
														var rucReceptor3 = oModel2.getProperty("/cac:AccountingCustomerParty/cbc:CustomerAssignedAccountID");
														var varRUCReceptor = "";
														if (rucReceptor1.toString().trim() !== "") {
															varRUCReceptor = rucReceptor1;
														} else if (rucReceptor2.toString().trim() !== "") {
															varRUCReceptor = rucReceptor2;
														} else if (rucReceptor3.toString().trim() !== "") {
															varRUCReceptor = rucReceptor3;
														} else {
															varRUCReceptor = "";
														}
														if (varRUCReceptor === usuarioRuc) {
															var recRazonSocial1 = oModel2.getProperty(
																"/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cbc:RegistrationName");
															var recRazonSocial2 = oModel2.getProperty(
																"/cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
															var varRecRazonSocial = "";
															if (recRazonSocial1.toString().trim() !== "") {
																varRecRazonSocial = recRazonSocial1;
															} else if (recRazonSocial2.toString().trim() !== "") {
																varRecRazonSocial = recRazonSocial2;
															} else {
																varRecRazonSocial = "";
															}

															var varMoneda = oModel2.getProperty("/cbc:DocumentCurrencyCode");

															//////////////////////////////////////////////////////////////////////////7
															var varCabeTotalImporte = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
															var varCabeTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
															var varCabeTotalSinIGV = parseFloat(varCabeTotalImporte, 10) - parseFloat(varCabeTotalIGV, 10);
															var varCabePorcentajeIGV = (parseFloat(varCabeTotalImporte, 10) / parseFloat(varCabeTotalSinIGV, 10) - 1) * 100;
															varCabePorcentajeIGV = varCabePorcentajeIGV.toFixed(0);
															if (isNaN(varCabePorcentajeIGV)) {
																varCabePorcentajeIGV = 0;
															}
															//////////////////////////////////////////////////////////////////////////7

															//var varIGV = "18%";
															var varIGV = varCabePorcentajeIGV + "%";

															var llaveCabeceraFacLabel = [];
															llaveCabeceraFacLabel[0] = "Versión del UBL";
															//		llaveCabeceraFacLabel[1] = "Numeración de la Factura";
															llaveCabeceraFacLabel[1] = "Fecha de Emisión";
															llaveCabeceraFacLabel[2] = "Nombres o Denominación o Razón Social";
															llaveCabeceraFacLabel[3] = "Nombre Comercial";
															llaveCabeceraFacLabel[4] = "Número de RUC";
															llaveCabeceraFacLabel[5] = "Tipo de documento";
															llaveCabeceraFacLabel[6] = "Número de RUC del adquirente o usuario";
															llaveCabeceraFacLabel[7] = "Nombres o Denominación o Razón Social del adquirente o usuario";
															llaveCabeceraFacLabel[8] = "Moneda";
															llaveCabeceraFacLabel[9] = "Tasa de IGV";
															llaveCabeceraFacLabel[10] = "Tipo de detracción";
															llaveCabeceraFacLabel[11] = "Dirección";

															var llaveCabeceraFacValue = [];
															llaveCabeceraFacValue[0] = varVersionUBL;
															//		llaveCabeceraFacValue[1] = varNumFactura;
															llaveCabeceraFacValue[1] = varFecEmision;
															llaveCabeceraFacValue[2] = varEmiRazonSocial;
															llaveCabeceraFacValue[3] = varNomComercial;
															llaveCabeceraFacValue[4] = varRUCEmisor;
															llaveCabeceraFacValue[5] = varCodTipoDoc;
															llaveCabeceraFacValue[6] = varRUCReceptor;
															llaveCabeceraFacValue[7] = varRecRazonSocial;
															llaveCabeceraFacValue[8] = varMoneda;
															llaveCabeceraFacValue[9] = varIGV;
															llaveCabeceraFacValue[10] = varCodTipoDetraccion;
															llaveCabeceraFacValue[11] = varDireccion;

															var llaveCabecera = {};
															for (var i = 0; i < llaveCabeceraFacValue.length; i++) {
																llaveCabecera = {};
																llaveCabecera.label = llaveCabeceraFacLabel[i];
																llaveCabecera.value = llaveCabeceraFacValue[i];
																vectorCabeceraFactura.push(llaveCabecera);
															}
															oModel.setProperty("/pages/0/description", varNumFactura);
															oModel.setProperty("/pages/0/groups/0/elements", vectorCabeceraFactura);

															oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);

															// Detalle de la Factura
															var cont = 1;
															var tamDetalleFactura = 0;
															var realizar = true;
															var texto = "";
															var textoVariable = "";
															var InvoiceLine = oModel2.getProperty("/cac:InvoiceLine");
															var CreditNoteLine = oModel2.getProperty("/cac:CreditNoteLine");
															var DebitNoteLine = oModel2.getProperty("/cac:DebitNoteLine");
															if (InvoiceLine.toString().trim() !== "") {
																texto = "/cac:InvoiceLine";
																textoVariable = "/cbc:InvoicedQuantity";
															} else if (CreditNoteLine.toString().trim() !== "") {
																texto = "/cac:CreditNoteLine";
																textoVariable = "/cbc:CreditedQuantity";
															} else if (DebitNoteLine.toString().trim() !== "") {
																texto = "/cac:DebitNoteLine";
																textoVariable = "/cbc:DebitedQuantity";
															} else {
																realizar = false;
															}

															if (realizar) {
																while (cont === 1) {
																	try {
																		oModel2.getProperty(texto + "/" + tamDetalleFactura + "/cbc:ID");
																		tamDetalleFactura = tamDetalleFactura + 1;
																	} catch (err) {
																		cont = 0;
																	}
																}

																var varPosicion = [];
																var varCodigo = [];
																var varDescripcion = [];
																var varUnidMedida = [];
																var varCantidad = [];
																var varAfectacionIGV = [];
																var varPrecioUnitxItem = [];
																var varPrecioVentaxItem = [];
																var varTotalIGVxItem = [];
																var varValorVentaxItem = [];
																var varValortotalNetoXItem = [];
																var varValorPorcentajeIGV = [];

																var llaveDetalle = {};
																var valor1Codigo = "";
																var valor2Codigo = "";
																var descripcionTotal = "";
																var var1PorcentajeVal = "";
																var var2PorcentajeVal = "";
																for (var j = 0; j < tamDetalleFactura; j++) {
																	llaveDetalle = {};

																	varPosicion[j] = oModel2.getProperty(texto + "/" + j + "/cbc:ID");

																	valor1Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:SellersItemIdentification/cbc:ID");
																	valor2Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Value");
																	if (valor1Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor1Codigo;
																	} else if (valor2Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor2Codigo;
																	} else {
																		varCodigo[j] = "";
																	}

																	varDescripcion[j] = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
																	descripcionTotal = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
																	if (descripcionTotal.toString().trim() !== "") {
																		varDescripcion[j] = varDescripcion[j] + " - " + descripcionTotal;
																	}

																	varUnidMedida[j] = oModel2.getProperty(texto + "/" + j + textoVariable + "/@unitCode");
																	varCantidad[j] = oModel2.getProperty(texto + "/" + j + textoVariable);
																	varAfectacionIGV[j] = oModel2.getProperty(texto + "/" + j +
																		"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
																	varPrecioUnitxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
																	varPrecioVentaxItem[j] = oModel2.getProperty(texto + "/" + j +
																		"/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
																	varTotalIGVxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
																	varValorVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
																	varValortotalNetoXItem[j] = parseFloat(varTotalIGVxItem[j], 10) + parseFloat(varValorVentaxItem[j], 10);

																	var1PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
																	var2PorcentajeVal = oModel2.getProperty(texto + "/" + j +
																		"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
																	if (var1PorcentajeVal.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var1PorcentajeVal;
																	} else if (var2PorcentajeVal.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var2PorcentajeVal;
																	} else {
																		varValorPorcentajeIGV[j] = "0.00";
																	}

																	llaveDetalle.clistItemDetalleFacturaPosicion = varPosicion[j];
																	llaveDetalle.clistItemDetalleFacturaEstado = "Sin Asignar";
																	llaveDetalle.clistItemDetalleFacturaCodigo = varCodigo[j];
																	llaveDetalle.clistItemDetalleFacturaDescripcion = varDescripcion[j].substring(0, 99);
																	llaveDetalle.clistItemDetalleFacturaUniMedida = varUnidMedida[j];
																	llaveDetalle.clistItemDetalleFacturaCantidad = varCantidad[j];
																	llaveDetalle.clistItemDetalleFacturaAfectacionIGV = varAfectacionIGV[j];
																	llaveDetalle.clistItemDetalleFacturaPreUnixItem = varPrecioUnitxItem[j];
																	llaveDetalle.clistItemDetalleFacturaPreVenxItem = varPrecioVentaxItem[j];
																	llaveDetalle.clistItemDetalleFacturaTotIGVxItem = varTotalIGVxItem[j];
																	llaveDetalle.clistItemDetalleFacturaValorVenxItem = varValorVentaxItem[j];
																	llaveDetalle.clistItemDetalleFacturaTotal = "0";
																	//var obValconIGV = parseFloat(varValorVentaxItem[j]) * 1.18;
																	var obValconIGV = parseFloat(varValorVentaxItem[j]) * (parseFloat(varValorPorcentajeIGV[j], 10) / 100 + 1);
																	llaveDetalle.clistItemDetalleFacturaValortotalNetoXItem = obValconIGV.toFixed(2);
																	llaveDetalle.clistItemsOrdenCompra = [];

																	vectorDetalleFactura.push(llaveDetalle);
																}

																oModel.setProperty("/listItemDetalleFactura", vectorDetalleFactura);

																// Resultados del Detalle de la Factura
																var varTotalDescuentos = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
																var varTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
																var varImporteTotal = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");

																this.getView().byId("idTotalDescuentos").setValue("     " + varTotalDescuentos);
																this.getView().byId("idTotalIGV").setValue("     " + varTotalIGV);
																this.getView().byId("idImporteTotal").setValue("     " + varImporteTotal);
																var varTotatlSinIGV = parseFloat(varImporteTotal, 10) - parseFloat(varTotalIGV, 10);
																oModel.setProperty("/valGlobalImporteTotalIGV", varTotatlSinIGV.toFixed(2));

																// Validar la Factura con la Orden de Compra

																sap.m.MessageToast.show("Se realizó la carga XML.");
																this.validarSunat();
																// Validar Documentos Adjuntos
																var varTblTam = oModel.getProperty("/listTablaDocumentos").length;
																if (varTblTam === 0) {
																	this.getView().byId("idValidacionDoc").setText("Se requiere asignar todos los Documentos Sustentos de la factura.");
																	this.getView().byId("idValidacionDoc").setType("Warning");
																	this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
																} else {
																	this.getView().byId("idFacturar").setEnabled(true);
																}
																this.getView().byId("idAnadirDocSus").setEnabled(true);

																this.verificarAsignaciónPosFactura();
															} else {
																sap.m.MessageToast.show("No se pudo realizar la carga de los items del XML.");

															}
														} else {
															var dialog = new sap.m.Dialog({
																title: varRUCReceptor + " - " + usuarioRuc,
																type: "Message",
																state: "Warning",
																content: new sap.m.Text({
																	text: "El número de RUC no corresponde con el del RUC de la empresa."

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
													} else {
														this.limpiarPantalla();
														var dialog = new sap.m.Dialog({
															//title: varRUCEmisor + " - " + usuarioLogin,
															title: "Error",
															type: "Message",
															state: "Error",
															content: new sap.m.Text({

																//text: "El número de RUC del usuario no corresponde con el del RUC del proveedor."
																text: "El número de RUC " + varRUCEmisor +
																	" del proveedor que indica la factura no corresponde con su número de RUC " +
																	usuarioLogin + "."
															}),
															beginButton: new sap.m.Button({
																text: "Aceptar",
																type: "Transparent",
																press: function () {
																	dialog.close();
																	dialog.destroy();

																}.bind(this)
															}),
															afterClose: function () {
																dialog.destroy();
															}
														});

														dialog.open();
													}
													/*} else {
														var dialog = new sap.m.Dialog({
															title: varRUCEmisor + " - " + usuarioLogin,
															type: "Message",
															state: "Warning",
															content: new sap.m.Text({
		
																text: "El número de RUC del usuario no corresponde con el del RUC del proveedor."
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
													}*/
													////////////////////////////////////////////////////////////////////////
												} else {
													this.getView().setBusy(false);
													var dialogValDocIns = new sap.m.Dialog({
														title: "Error factura",
														type: "Message",
														state: "Error",
														icon: "sap-icon://error",
														content: new sap.m.Text({
															text: "La factura " + varNumFacturaValid + " que se intenta ingresar ya ha sido registrada."
														}),
														beginButton: new sap.m.Button({
															text: "Aceptar",
															press: function () {
																dialogValDocIns.close();
																dialogValDocIns.destroy();
															}
														}),
														afterClose: function () {
															dialogValDocIns.destroy();
														}
													});
													dialogValDocIns.open();
												}
											} else if (varValidarTipoDeDocumento === "08") {
												if (lenghtV === 0) {
													////////////////////////////////////////////////////////////////////////
													oModel.setProperty("/listItemCabeceraFactura", []);
													oModel.setProperty("/listItemDetalleFactura", []);
													var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
													var vectorDetalleFactura = oModel.getProperty("/listItemDetalleFactura");

													// Cabecera de la Factura
													var varVersionUBL = oModel2.getProperty("/cbc:UBLVersionID");
													var varNumFactura = this.fun_completar_ceros(oModel2.getProperty("/cbc:ID")); //MM-AJUSTES-20250917
													var varFecEmision = oModel2.getProperty("/cbc:IssueDate");
													var varDireccion = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PhysicalLocation/cbc:Description");
													var varEmiRazonSocial = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
													var varNomComercial = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
													var rucEmisor1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/CompanyID");
													var rucEmisor2 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyIdentification/cbc:ID");
													var rucEmisor3 = oModel2.getProperty("/cac:AccountingSupplierParty/cbc:CustomerAssignedAccountID");
													var varRUCEmisor = "";
													if (rucEmisor1.toString().trim() !== "") {
														varRUCEmisor = rucEmisor1;
													} else if (rucEmisor2.toString().trim() !== "") {
														varRUCEmisor = rucEmisor2;
													} else if (rucEmisor3.toString().trim() !== "") {
														varRUCEmisor = rucEmisor3;
													} else {
														varRUCEmisor = "";
													}
													//if (varRUCEmisor === usuarioLogin) {

													var varCodTipoDoc = "08";
													//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
													var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
													if (varCodTipoDetraccion !== "") {
														//varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
														varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
														var varTamCodigoDetr = oModel.getProperty("/codigoDetr").length;
														for (var k = 0; k < varTamCodigoDetr; k++) {
															if (parseInt(oModel.getProperty("/codigoDetr/" + k + "/codigo"), 10) === parseInt(varCodTipoDetraccion, 10)) {
																var comboDetra = this.getView().byId("idCodigoDetra");
																var firstItem = comboDetra.getItems()[k];
																comboDetra.setSelectedItem(firstItem, true);
															}
														}
													} else {
														varCodTipoDetraccion = "-----";
														var comboDetra = this.getView().byId("idCodigoDetra");
														var firstItem = comboDetra.getItems()[0];
														comboDetra.setSelectedItem(firstItem, true);
													}
													var rucReceptor1 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/CompanyID");
													var rucReceptor2 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyIdentification/cbc:ID");
													var rucReceptor3 = oModel2.getProperty("/cac:AccountingCustomerParty/cbc:CustomerAssignedAccountID");
													var varRUCReceptor = "";
													if (rucReceptor1.toString().trim() !== "") {
														varRUCReceptor = rucReceptor1;
													} else if (rucReceptor2.toString().trim() !== "") {
														varRUCReceptor = rucReceptor2;
													} else if (rucReceptor3.toString().trim() !== "") {
														varRUCReceptor = rucReceptor3;
													} else {
														varRUCReceptor = "";
													}
													if (varRUCReceptor === usuarioRuc) {
														var recRazonSocial1 = oModel2.getProperty(
															"/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cbc:RegistrationName");
														var recRazonSocial2 = oModel2.getProperty(
															"/cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
														var varRecRazonSocial = "";
														if (recRazonSocial1.toString().trim() !== "") {
															varRecRazonSocial = recRazonSocial1;
														} else if (recRazonSocial2.toString().trim() !== "") {
															varRecRazonSocial = recRazonSocial2;
														} else {
															varRecRazonSocial = "";
														}

														var varMoneda = oModel2.getProperty("/cbc:DocumentCurrencyCode");

														//////////////////////////////////////////////////////////////////////////7
														var varCabeTotalImporte = oModel2.getProperty("/cac:RequestedMonetaryTotal/cbc:PayableAmount");

														var varCabeTotalIGV = "";
														var varCabeTotalIGV1 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
														var varCabeTotalIGV2 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
														if (varCabeTotalIGV1.toString().trim() !== "") {
															varCabeTotalIGV = varCabeTotalIGV1;
														} else if (varCabeTotalIGV2.toString().trim() !== "") {
															varCabeTotalIGV = varCabeTotalIGV2;
														}

														var varCabeTotalSinIGV = parseFloat(varCabeTotalImporte, 10) - parseFloat(varCabeTotalIGV, 10);
														var varCabePorcentajeIGV = (parseFloat(varCabeTotalImporte, 10) / parseFloat(varCabeTotalSinIGV, 10) - 1) * 100;
														varCabePorcentajeIGV = varCabePorcentajeIGV.toFixed(0);
														if (isNaN(varCabePorcentajeIGV)) {
															varCabePorcentajeIGV = 0;
														}
														//////////////////////////////////////////////////////////////////////////7

														//var varIGV = "18%";
														var varIGV = varCabePorcentajeIGV + "%";

														var llaveCabeceraFacLabel = [];
														llaveCabeceraFacLabel[0] = "Versión del UBL";
														//		llaveCabeceraFacLabel[1] = "Numeración de la Factura";
														llaveCabeceraFacLabel[1] = "Fecha de Emisión";
														llaveCabeceraFacLabel[2] = "Nombres o Denominación o Razón Social";
														llaveCabeceraFacLabel[3] = "Nombre Comercial";
														llaveCabeceraFacLabel[4] = "Número de RUC";
														llaveCabeceraFacLabel[5] = "Tipo de documento";
														llaveCabeceraFacLabel[6] = "Número de RUC del adquirente o usuario";
														llaveCabeceraFacLabel[7] = "Nombres o Denominación o Razón Social del adquirente o usuario";
														llaveCabeceraFacLabel[8] = "Moneda";
														llaveCabeceraFacLabel[9] = "Tasa de IGV";
														llaveCabeceraFacLabel[10] = "Tipo de detracción";
														llaveCabeceraFacLabel[11] = "Dirección";

														var llaveCabeceraFacValue = [];
														llaveCabeceraFacValue[0] = varVersionUBL;
														//		llaveCabeceraFacValue[1] = varNumFactura;
														llaveCabeceraFacValue[1] = varFecEmision;
														llaveCabeceraFacValue[2] = varEmiRazonSocial;
														llaveCabeceraFacValue[3] = varNomComercial;
														llaveCabeceraFacValue[4] = varRUCEmisor;
														llaveCabeceraFacValue[5] = varCodTipoDoc;
														llaveCabeceraFacValue[6] = varRUCReceptor;
														llaveCabeceraFacValue[7] = varRecRazonSocial;
														llaveCabeceraFacValue[8] = varMoneda;
														llaveCabeceraFacValue[9] = varIGV;
														llaveCabeceraFacValue[10] = varCodTipoDetraccion;
														llaveCabeceraFacValue[11] = varDireccion;

														var llaveCabecera = {};
														for (var i = 0; i < llaveCabeceraFacValue.length; i++) {
															llaveCabecera = {};
															llaveCabecera.label = llaveCabeceraFacLabel[i];
															llaveCabecera.value = llaveCabeceraFacValue[i];
															vectorCabeceraFactura.push(llaveCabecera);
														}
														oModel.setProperty("/pages/0/description", varNumFactura);
														oModel.setProperty("/pages/0/groups/0/elements", vectorCabeceraFactura);

														oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);

														// Detalle de la Factura
														var cont = 1;
														var tamDetalleFactura = 0;
														var realizar = true;
														var texto = "";
														var textoVariable = "";
														var InvoiceLine = oModel2.getProperty("/cac:InvoiceLine");
														var CreditNoteLine = oModel2.getProperty("/cac:CreditNoteLine");
														var DebitNoteLine = oModel2.getProperty("/cac:DebitNoteLine");
														if (InvoiceLine.toString().trim() !== "") {
															texto = "/cac:InvoiceLine";
															textoVariable = "/cbc:InvoicedQuantity";
														} else if (CreditNoteLine.toString().trim() !== "") {
															texto = "/cac:CreditNoteLine";
															textoVariable = "/cbc:CreditedQuantity";
														} else if (DebitNoteLine.toString().trim() !== "") {
															texto = "/cac:DebitNoteLine";
															textoVariable = "/cbc:DebitedQuantity";
														} else {
															realizar = false;
														}

														if (realizar) {
															while (cont === 1) {
																try {
																	oModel2.getProperty(texto + "/" + tamDetalleFactura + "/cbc:ID");
																	tamDetalleFactura = tamDetalleFactura + 1;
																} catch (err) {
																	cont = 0;
																}
															}

															var varPosicion = [];
															var varCodigo = [];
															var varDescripcion = [];
															var varUnidMedida = [];
															var varCantidad = [];
															var varAfectacionIGV = [];
															var varPrecioUnitxItem = [];
															var varPrecioVentaxItem = [];
															var varTotalIGVxItem = [];
															var varValorVentaxItem = [];
															var varValortotalNetoXItem = [];
															var varValorPorcentajeIGV = [];

															var llaveDetalle = {};
															var valor1Codigo = "";
															var valor2Codigo = "";
															var descripcionTotal = "";
															var var1PorcentajeVal = "";
															var var2PorcentajeVal = "";
															for (var j = 0; j < tamDetalleFactura; j++) {
																llaveDetalle = {};

																varPosicion[j] = oModel2.getProperty(texto + "/" + j + "/cbc:ID");

																valor1Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:SellersItemIdentification/cbc:ID");
																valor2Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Value");
																if (valor1Codigo.toString().trim() !== "") {
																	varCodigo[j] = valor1Codigo;
																} else if (valor2Codigo.toString().trim() !== "") {
																	varCodigo[j] = valor2Codigo;
																} else {
																	varCodigo[j] = "";
																}

																varDescripcion[j] = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
																descripcionTotal = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
																if (descripcionTotal.toString().trim() !== "") {
																	varDescripcion[j] = varDescripcion[j] + " - " + descripcionTotal;
																}

																varUnidMedida[j] = oModel2.getProperty(texto + "/" + j + textoVariable + "/@unitCode");
																varCantidad[j] = oModel2.getProperty(texto + "/" + j + textoVariable);
																varAfectacionIGV[j] = oModel2.getProperty(texto + "/" + j +
																	"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
																varPrecioUnitxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
																varPrecioVentaxItem[j] = oModel2.getProperty(texto + "/" + j +
																	"/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
																varTotalIGVxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
																varValorVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
																varValortotalNetoXItem[j] = parseFloat(varTotalIGVxItem[j], 10) + parseFloat(varValorVentaxItem[j], 10);

																var1PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
																var2PorcentajeVal = oModel2.getProperty(texto + "/" + j +
																	"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
																if (var1PorcentajeVal.toString().trim() !== "") {
																	varValorPorcentajeIGV[j] = var1PorcentajeVal;
																} else if (var2PorcentajeVal.toString().trim() !== "") {
																	varValorPorcentajeIGV[j] = var2PorcentajeVal;
																} else {
																	varValorPorcentajeIGV[j] = "0.00";
																}

																llaveDetalle.clistItemDetalleFacturaPosicion = varPosicion[j];
																llaveDetalle.clistItemDetalleFacturaEstado = "Sin Asignar";
																llaveDetalle.clistItemDetalleFacturaCodigo = varCodigo[j];
																llaveDetalle.clistItemDetalleFacturaDescripcion = varDescripcion[j].substring(0, 99);
																llaveDetalle.clistItemDetalleFacturaUniMedida = varUnidMedida[j];
																llaveDetalle.clistItemDetalleFacturaCantidad = varCantidad[j];
																llaveDetalle.clistItemDetalleFacturaAfectacionIGV = varAfectacionIGV[j];
																llaveDetalle.clistItemDetalleFacturaPreUnixItem = varPrecioUnitxItem[j];
																llaveDetalle.clistItemDetalleFacturaPreVenxItem = varPrecioVentaxItem[j];
																llaveDetalle.clistItemDetalleFacturaTotIGVxItem = varTotalIGVxItem[j];
																llaveDetalle.clistItemDetalleFacturaValorVenxItem = varValorVentaxItem[j];
																llaveDetalle.clistItemDetalleFacturaTotal = "0";
																//var obValconIGV = parseFloat(varValorVentaxItem[j]) * 1.18;
																var obValconIGV = parseFloat(varValorVentaxItem[j]) * (parseFloat(varValorPorcentajeIGV[j], 10) / 100 + 1);
																llaveDetalle.clistItemDetalleFacturaValortotalNetoXItem = obValconIGV.toFixed(2);
																llaveDetalle.clistItemsOrdenCompra = [];

																vectorDetalleFactura.push(llaveDetalle);
															}

															oModel.setProperty("/listItemDetalleFactura", vectorDetalleFactura);

															// Resultados del Detalle de la Factura
															var varTotalDescuentos = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
															if (varTotalDescuentos.toString().trim() === "") {
																varTotalDescuentos = "0.00";
															}

															var varTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
															var varImporteTotal = oModel2.getProperty("/cac:RequestedMonetaryTotal/cbc:PayableAmount");

															this.getView().byId("idTotalDescuentos").setValue("     " + varTotalDescuentos);
															this.getView().byId("idTotalIGV").setValue("     " + varTotalIGV);
															this.getView().byId("idImporteTotal").setValue("     " + varImporteTotal);
															var varTotatlSinIGV = parseFloat(varImporteTotal, 10) - parseFloat(varTotalIGV, 10);
															oModel.setProperty("/valGlobalImporteTotalIGV", varTotatlSinIGV.toFixed(2));

															// Validar la Factura con la Orden de Compra

															sap.m.MessageToast.show("Se realizó la carga XML.");
															this.validarSunat();
															// Validar Documentos Adjuntos
															var varTblTam = oModel.getProperty("/listTablaDocumentos").length;
															if (varTblTam === 0) {
																this.getView().byId("idValidacionDoc").setText("Se requiere asignar todos los Documentos Sustentos de la factura.");
																this.getView().byId("idValidacionDoc").setType("Warning");
																this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
															} else {
																this.getView().byId("idFacturar").setEnabled(true);
															}
															this.getView().byId("idAnadirDocSus").setEnabled(true);

															this.verificarAsignaciónPosFactura();
														} else {
															sap.m.MessageToast.show("No se pudo realizar la carga de los items del XML.");

														}
													} else {
														var dialog = new sap.m.Dialog({
															title: varRUCReceptor + " - " + usuarioRuc,
															type: "Message",
															state: "Warning",
															content: new sap.m.Text({
																text: "El número de RUC no corresponde con el del RUC de la empresa."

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
													/*} else {
														var dialog = new sap.m.Dialog({
															title: varRUCEmisor + " - " + usuarioLogin,
															type: "Message",
															state: "Warning",
															content: new sap.m.Text({
		
																text: "El número de RUC del usuario no corresponde con el del RUC del proveedor."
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
													}*/
													////////////////////////////////////////////////////////////////////////
												} else {
													this.getView().setBusy(false);
													var dialogValDocIns = new sap.m.Dialog({
														title: "Error factura",
														type: "Message",
														state: "Error",
														icon: "sap-icon://error",
														content: new sap.m.Text({
															text: "La factura " + varNumFacturaValid + " que se intenta ingresar ya ha sido registrada."
														}),
														beginButton: new sap.m.Button({
															text: "Aceptar",
															press: function () {
																dialogValDocIns.close();
																dialogValDocIns.destroy();
															}
														}),
														afterClose: function () {
															dialogValDocIns.destroy();
														}
													});
													dialogValDocIns.open();
												}
											} else {
												this.getView().setBusy(false);
												var dialogValTipFac = new sap.m.Dialog({
													title: "Error factura",
													type: "Message",
													state: "Error",
													icon: "sap-icon://error",
													content: new sap.m.Text({
														text: "La Factura que se Intenta Ingresar no es un tipo Factura(01) o Nota de débito(08)"
													}),
													beginButton: new sap.m.Button({
														text: "Aceptar",
														press: function () {
															dialogValTipFac.close();
															dialogValTipFac.destroy();
														}
													}),
													afterClose: function () {
														dialogValTipFac.destroy();
													}
												});
												dialogValTipFac.open();
											}

										}.bind(this),
										error: function (oError) {
											this.getView().setBusy(false);
											var dialog = new sap.m.Dialog({
												title: "Error factura",
												type: "Message",
												state: "Error",
												icon: "sap-icon://error",
												content: new sap.m.Text({
													text: oError.responseText
												}),
												beginButton: new sap.m.Button({
													text: "Aceptar",
													press: function () {
														dialog.close();
														dialog.destroy();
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
									var dialog = new sap.m.Dialog({
										title: "Mensaje de error",
										type: "Message",
										state: "Warning",
										icon: "sap-icon://error",
										content: new sap.m.Text({
											text: "No existe forma de pago a esta factura."
										}),
										beginButton: new sap.m.Button({
											text: "Aceptar",
											press: function () {
												dialog.close();
												dialog.destroy();
											}.bind(this)
										}),
										afterClose: function () {
											dialog.destroy();
										}
									});
									dialog.open();
								}
							} else {
								var dialog = new sap.m.Dialog({
									title: "Mensaje de error",
									type: "Message",
									state: "Warning",
									icon: "sap-icon://error",
									content: new sap.m.Text({
										text: "Factura no aceptada, sólo se aceptan facturas emitidas desde " + this.obtenerFechaMenos7Dias()
									}),
									beginButton: new sap.m.Button({
										text: "Aceptar",
										press: function () {
											dialog.close();
											dialog.destroy();
										}.bind(this)
									}),
									afterClose: function () {
										dialog.destroy();
									}
								});
								dialog.open();
							}
							////////////////////////////////////////////////////////////////////////

						} catch (err) {
							oModel.setProperty("/listItemDetalleFactura", []);
							this.verificarAsignaciónPosFactura();

						}
					}.bind(this);
					reader.readAsText(file);
					this.getView().setBusy(false);
				} else {
					this.getView().setBusy(false);
				}
			} catch (err) {
				var dialog9 = new sap.m.Dialog({ //20250925
					title: "Error",
					type: "Message",
					state: "Error",
					icon: "sap-icon://error",
					content: new sap.m.Text({
						text: "La nomenclatura del XML no cumple con el formato esperado. Por favor, corrija la nomenclatura y vuelva a intentarlo."
					}),
					beginButton: new sap.m.Button({
						text: "Aceptar",
						press: function () {
							dialog9.close();
							dialog9.destroy();
						}.bind(this)
					}),
					afterClose: function () {
						dialog9.destroy();
					}
				});
				dialog9.open();
				this.getView().setBusy(false);
			}
		},

		formatStatusItemFac: function (est) {
			if (est !== "" && est !== null && est !== undefined) {
				if (est === "Sin Asignar") {
					return "Information";
				} else if (est === "Falta Asignar") {
					return "Warning";
				} else if (est === "Sobre-Asignado") {
					return "Error";
				} else {
					return "Success";
				}
			} else {
				return "None";
			}
		},
		btnInicio: function () {
			var oModel = this.getView().getModel("myParam");
			var listItemDetalleFactura = oModel.getProperty("/listItemDetalleFactura");
			if (listItemDetalleFactura.length === 0) {
				this.getRouter().navTo("Vista_Menu_Principal");
			} else {
				var dialogMensaje = new sap.m.Dialog({
					draggable: true,
					resizable: true,
					contentWidth: "370px",
					title: "Mensaje de confirmación",
					content: [
						new sap.m.Label({
							text: "¿Está seguro de volver al menú de inicio?",
							wrapping: true,
							design: "Bold",
							width: "100%"
						}),
						new sap.m.Label({
							text: "El detalle de la factura al igual que su cabecera serán eliminados.",
							wrapping: true,
							width: "100%"
						})
					],
					state: "Warning",
					type: "Message",
					beginButton: new sap.m.Button({
						press: function () {
							dialogMensaje.close();
							this.varContValidar = 0;
							this.getRouter().navTo("Vista_Menu_Principal");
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
			}
		},
		getRouter: function () {

			return sap.ui.core.UIComponent.getRouterFor(this);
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
					},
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

		funcInicializarConteoDeTablas: function () {

			/// 20200608
			var oThis = this;
			var oView = oThis.getView();
			var oModel = oView.getModel("myParam");
			this.getView().setBusy(true);

			var varTamListCabecera = 0;
			var varTamListDetalleFact = 0;
			var varTamListDetallePos = 0;
			var varTamListDocumentos = 0;

			var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
			if (vectorCabeceraFactura.length > 1) {
				varTamListCabecera = 1;
			}
			var vectorDetalleFactura = oModel.getProperty("/listItemDetalleFactura");
			for (var i = 0; i < vectorDetalleFactura.length; i++) {
				varTamListDetalleFact++;
				var itemsOC = vectorDetalleFactura[i].clistItemsOrdenCompra;
				for (var j = 0; j < itemsOC.length; j++) {
					varTamListDetallePos++;
				}
			}
			var vectorTablaDocumentos = oModel.getProperty("/listTablaDocumentos");
			for (var i = 0; i < vectorTablaDocumentos.length; i++) {
				varTamListDocumentos++;
			}
			varTamListDocumentos = 1 * parseInt(varTamListDocumentos, 10);

			var varTotal = varTamListCabecera + varTamListDetalleFact + varTamListDetallePos + varTamListDocumentos;
			this.varTotalInsert = varTotal;
			/// 20200608
		},

		obtenerCodigoIGV: function (totalIGV, totalSinIGV) {

			// Normalizar valores: convertir a string y limpiar espacios
			const igvStr = (totalIGV ?? "").toString().trim();
			const sinIgvStr = (totalSinIGV ?? "").toString().trim();

			// Convertir a número flotante
			const igv = parseFloat(igvStr);
			const sinIgv = parseFloat(sinIgvStr);

			// Validaciones de valores inválidos o vacíos
			if (
				!igvStr ||
				!sinIgvStr ||
				isNaN(igv) ||
				isNaN(sinIgv) ||
				sinIgv === 0 ||
				igv === 0
			) {
				return "C0";
			}

			// Cálculo del IGV
			let igvCalculado = (igv * 100) / sinIgv;

			// Redondeo a entero
			igvCalculado = Math.round(igvCalculado);

			// Condicionales
			if (igvCalculado === 10) return "C7";
			if (igvCalculado === 18) return "C1";

			return "C0"; // Default
		},

		btnFacturar2: function () {
			this.varTotalInsertEje = 0;
			this.varTotalInsertEjeError = 0;
			this.varTotalInsertEjeErrorVal = false;
			this.funcInicializarConteoDeTablas();
			this.getView().setBusy(true);

			//var url = "/odatabnv/odata2.svc/";
			var url = "" + this.varTableURL + "/";
			var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
			var filters = [];
			var filter;

			var fecha = new Date();
			var dia = fecha.getDate();
			var mes = fecha.getMonth() + 1;
			var minutos = fecha.getMinutes();
			var segundos = fecha.getSeconds();
			dia = dia.toString();
			mes = mes.toString();
			minutos = minutos.toString();
			segundos = segundos.toString();
			if (dia.length === 1) {
				dia = "0" + dia;
			}
			if (mes.length === 1) {
				mes = "0" + mes;
			}
			if (minutos.length === 1) {
				minutos = "0" + minutos;
			}
			if (segundos.length === 1) {
				segundos = "0" + segundos;
			}
			var date = fecha.getFullYear() + '/' + mes + '/' + dia;
			var time = fecha.getHours() + ":" + minutos + ":" + segundos;

			var oView22 = this.getView();
			var oModel22 = oView22.getModel("myParam");
			var totalDesc = this.getView().byId("idTotalDescuentos").getValue();
			var totalIGV = this.getView().byId("idTotalIGV").getValue();
			var totalSinIGV = oModel22.getProperty("/valGlobalImporteTotalIGV");
			var totalImp = this.getView().byId("idImporteTotal").getValue();

			var oObtenerCodigoIGV = this.obtenerCodigoIGV(totalIGV, totalSinIGV)

			var oView22 = this.getView();
			var oModel22 = oView22.getModel("myParam");
			oView22.setModel(oModel22);

			var usuarioLogin = oModel22.getProperty("/usuarioLogin");

			var model = this.getView().getModel("myParam");
			model.setProperty("/listErrores", []);
			var paginaCard = model.getProperty("/pages/0");
			filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, this.varRucDeLaEmpresa);
			filters.push(filter);
			filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, usuarioLogin);
			filters.push(filter);
			filter = new sap.ui.model.Filter("ID_FACTURA", sap.ui.model.FilterOperator.EQ, paginaCard.description);
			filters.push(filter);

			var data = {};
			var formData = new FormData();
			var oHeaders = { 'X-CSRF-Token': this.token };
			var aArchivos = model.getProperty("/listTablaDocumentos");
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			let o_vector_doc = [];
			let o_llave_doc = {};
			for (var i1 = 0; i1 < aArchivos.length; i1++) {
				o_llave_doc = {};

				let o_tipo = "";
				let o_extension_fact = "";
				if (aArchivos[i1].clistTabDocuTipo === "01") {
					o_tipo = "F";
					if (aArchivos[i1].clistTabDocuExension === "application/pdf") {
						o_extension_fact = "R";
					} else if (aArchivos[i1].clistTabDocuExension === "text/xml") {
						o_extension_fact = "X";
					}
				} else if (aArchivos[i1].clistTabDocuTipo === "OC") {
					o_tipo = "O";
				}

				o_llave_doc.DESC_ADJ = aArchivos[i1].clistTabDocuNombreArch;
				o_llave_doc.TIP_ADJ = o_tipo;
				o_llave_doc.SUBTIP_ADJ = o_extension_fact;
				o_llave_doc.B64_ADJ = aArchivos[i1].clistTabBinario;
				o_vector_doc.push(o_llave_doc);
			}
			console.log(o_vector_doc);

			var cabecera = model.getProperty("/listItemCabeceraFactura");
			var usuario = model.getProperty("/usuarioLogin");
			var rucUser = model.getProperty("/usuarioRuc");
			var SOHeader = {};
			SOHeader.EM_RUC = this.varRucDeLaEmpresa;
			SOHeader.US_RUC = usuario;
			SOHeader.ID_FACTURA = paginaCard.description;

			SOHeader.UBL = cabecera[0].value.trim();
			SOHeader.FC_FEC_EMISION = cabecera[1].value.trim();
			SOHeader.NOM_DEM_RAZ = cabecera[2].value.trim().substring(0, 49);
			SOHeader.NOM_COMERCIAL = cabecera[3].value.trim().substring(0, 49);
			SOHeader.DIRECCION = cabecera[11].value.trim();
			SOHeader.TIPO_DOC = cabecera[5].value.trim();
			SOHeader.RUC_ADQ = cabecera[6].value.trim();
			SOHeader.NOM_DEM_RAZ_ADQ = cabecera[7].value.trim().substring(0, 49);
			SOHeader.MONEDA = cabecera[8].value.trim();
			SOHeader.TASA_IGV = cabecera[9].value.trim();
			SOHeader.TOTAL_DESC = totalDesc.trim();
			SOHeader.TOTAL_IGV = totalIGV.trim();
			SOHeader.TOTAL_IMP = totalImp.trim();
			SOHeader.FC_FEC_REGISTRO = date;
			SOHeader.TIPO_CARGA = "O";
			var oModeldivi = this.getView().getModel("myParam");
			SOHeader.TIPO_OPERACION = oModeldivi.getProperty("/gValorDeReferencia");
			SOHeader.DIVISION = "";
			SOHeader.CODIGO_CONCENTRACION = "";
			SOHeader.FC_HORA_REGISTRO = time;
			SOHeader.FC_USER_REGISTRO = usuario;
			SOHeader.FEC_JOB = "";
			SOHeader.ESTADO = "P";
			SOHeader.FEC_PAGO = "";
			SOHeader.FEC_TEN = "";
			SOHeader.TEXTO_CAB_DOCUMENTO = "";
			var listItemDetalleFactura = model.getProperty("/listItemDetalleFactura");

			var vector_1 = [];
			var vector_2 = [];
			var llavePos = {};
			var llaveItem = {};
			for (var a = 0; a < listItemDetalleFactura.length; a++) {
				llavePos = {};
				llavePos.EM_RUC = this.varRucDeLaEmpresa;
				llavePos.US_RUC = usuario;
				llavePos.ID_FACTURA = paginaCard.description;
				llavePos.POS_FACTURA = listItemDetalleFactura[a].clistItemDetalleFacturaPosicion;
				llavePos.PRECIO_NETO = listItemDetalleFactura[a].clistItemDetalleFacturaValortotalNetoXItem;
				llavePos.CODIGO = listItemDetalleFactura[a].clistItemDetalleFacturaCodigo;
				llavePos.DESCRIPCION = listItemDetalleFactura[a].clistItemDetalleFacturaDescripcion.substring(0, 99);
				llavePos.UND_MED = listItemDetalleFactura[a].clistItemDetalleFacturaUniMedida;

				llavePos.CANTIDAD = parseInt(listItemDetalleFactura[a].clistItemDetalleFacturaCantidad).toString();
				llavePos.PRE_UNI = parseFloat(listItemDetalleFactura[a].clistItemDetalleFacturaPreUnixItem).toFixed(2);
				llavePos.PRE_VENTA = parseFloat(listItemDetalleFactura[a].clistItemDetalleFacturaPreVenxItem).toFixed(2);
				vector_1.push(llavePos)

				var itemsOC = listItemDetalleFactura[a].clistItemsOrdenCompra;
				for (var b = 0; b < itemsOC.length; b++) {
					llaveItem = {};
					llaveItem.EM_RUC = this.varRucDeLaEmpresa;
					llaveItem.US_RUC = usuario;
					llaveItem.ID_FACTURA = paginaCard.description;
					llaveItem.POS_FACTURA = listItemDetalleFactura[a].clistItemDetalleFacturaPosicion;
					if (itemsOC[b].DE_NUMERO_ORDEN !== "" && itemsOC[b].DE_NUMERO_ORDEN !== null && itemsOC[b].DE_NUMERO_ORDEN !==
						undefined) {
						llaveItem.OC_NUMERO_ORDEN = itemsOC[b].DE_NUMERO_ORDEN;
					} else {
						llaveItem.OC_NUMERO_ORDEN = "";
					}
					if (itemsOC[b].DE_POSICION !== "" && itemsOC[b].DE_POSICION !== null && itemsOC[b].DE_POSICION !== undefined) {
						llaveItem.DE_POSICION = itemsOC[b].DE_POSICION;
					} else {
						llaveItem.DE_POSICION = "";
					}
					llaveItem.PRECIO_ING = parseFloat(itemsOC[b].DE_TOTAL).toFixed(2);
					llaveItem.CODIGO = "";
					llaveItem.DESCRIPCION = itemsOC[b].DE_DESCRIPCION.substring(0, 99);
					llaveItem.UND_MED = itemsOC[b].DE_MONEDA;
					llaveItem.CANTIDAD = parseFloat(itemsOC[b].DE_CANTIDAD.trim().toString().replace(',', '')).toFixed(2);

					var tipo = itemsOC[b].DE_TIPO;
					if (tipo === "S") {
						llaveItem.VALE = itemsOC[b].DE_DOC_MATERIAL;
						llaveItem.VALE_NUM = itemsOC[b].DE_NUM_MATERIAL;
					} else {
						llaveItem.VALE = itemsOC[b].DE_HOJA_ENTRADA;
						llaveItem.VALE_NUM = itemsOC[b].DE_NUM_SERVICIO;
					}
					llaveItem.FEC_VALE = itemsOC[b].DE_FEC_REGISTRO;
					if (itemsOC[b].DE_GUIA_REMISION !== "" && itemsOC[b].DE_GUIA_REMISION !== null && itemsOC[b].DE_GUIA_REMISION !==
						undefined) {
						llaveItem.GUIA_REMISION = itemsOC[b].DE_GUIA_REMISION;
					} else {
						llaveItem.GUIA_REMISION = "";
					}
					if (itemsOC[b].DE_POS_DOC_MATERIAL !== "" && itemsOC[b].DE_POS_DOC_MATERIAL !== null && itemsOC[b].DE_POS_DOC_MATERIAL !==
						undefined) {
						llaveItem.DE_POS_DOC_MATERIAL = itemsOC[b].DE_POS_DOC_MATERIAL;
					} else {
						llaveItem.DE_POS_DOC_MATERIAL = "";
					}
					if (itemsOC[b].DE_HOJA_ENTRADA !== "" && itemsOC[b].DE_HOJA_ENTRADA !== null && itemsOC[b].DE_HOJA_ENTRADA !==
						undefined) {
						llaveItem.DE_HOJA_ENTRADA = itemsOC[b].DE_HOJA_ENTRADA;
					} else {
						llaveItem.DE_HOJA_ENTRADA = "";
					}
					if (itemsOC[b].DE_DOC_MATERIAL !== "" && itemsOC[b].DE_DOC_MATERIAL !== null && itemsOC[b].DE_DOC_MATERIAL !==
						undefined) {
						llaveItem.DE_DOC_MATERIAL = itemsOC[b].DE_DOC_MATERIAL;
					} else {
						llaveItem.DE_DOC_MATERIAL = "";
					}

					llaveItem.PRE_UNI = "";
					llaveItem.PRE_VENTA = "";
					vector_2.push(llaveItem)

				}
			}

			let o_o_num_detraccion = "";
			if (this.getView().byId("idCodigoDetra").getSelectedItem().getKey() !== "NA") {
				o_o_num_detraccion = this.getView().byId("idCodigoDetra").getSelectedItem().getKey();
			}

			let o_new_t_fac = {
				"EST_DOC": SOHeader.ESTADO,
				"REF_DOC": SOHeader.TIPO_DOC + "-" + SOHeader.ID_FACTURA,
				"TIPO_DOC": SOHeader.TIPO_DOC,
				"NIF_EM": SOHeader.EM_RUC,
				"ID_PAIS": "PE",
				"REGNAME": SOHeader.NOM_DEM_RAZ_ADQ,
				"TIP_NIIF": "",
				"NIF_EMP_USR": SOHeader.US_RUC,
				"ID_PAIS_EMP_USR": "PE",
				"NAME_EMP_USR": SOHeader.NOM_COMERCIAL,
				"REGNAME_EMP_USER": SOHeader.NOM_DEM_RAZ,
				"TIP_NIIF_EMP_USER": "",
				"CODDF_EMP_USER": "",
				"FEC_EMISION": SOHeader.FC_FEC_EMISION,
				"FEC_VENCIMIENTO": SOHeader.FEC_VENCIMIENTO,
				"MONEDA": SOHeader.MONEDA,
				"FEC_INI_CF": "",
				"FEC_FIN_CF": "",
				"REF_OC": "",
				"REF_DOC_DESP": "",
				"REF_CON_ID": "",
				"REF_CON_DOC": "",
				"ID_RET_ER": o_o_num_detraccion,
				"RET_PORC": 0,
				"RET_IMP": 0,
				"CAT_TAX1": oObtenerCodigoIGV,
				"TOTAL_TAX1": SOHeader.TOTAL_IGV,
				"MON_TAX1": SOHeader.MONEDA,
				"POR_TAX1": parseFloat(SOHeader.TASA_IGV.substring(0, 2)).toFixed(2),
				"CAT_TAX2": null,
				"TOTAL_TAX2": 0,
				"MON_TAX2": null,
				"POR_TAX2": 0,
				"CAT_TAX3": null,
				"TOTAL_TAX3": 0,
				"MON_TAX3": null,
				"CAT_TAX4": null,
				"TOTAL_TAX4": 0,
				"MON_TAX4": null,
				"CAT_TAX5": null,
				"TOTAL_TAX5": 0,
				"MON_TAX5": null,
				"CAT_TAX6": null,
				"TOTAL_TAX6": 0,
				"MON_TAX6": null,
				"CAT_TAX7": null,
				"TOTAL_TAX7": 0,
				"MON_TAX7": null,
				"TOTAL": parseFloat(SOHeader.TOTAL_IMP).toFixed(2),
				"MON_TOTAL": SOHeader.MONEDA,
				"UBL": SOHeader.UBL,
				"ERP_DESC_OBS": "",
				"ERP_COND_PAGO": "",
				"ERP_FEC_BASE": "0000-00-00",
				"ERP_FEC_CONT": null,
				"ERP_FEC_PAGO": "",
				"ERP_BANCO": null,
				"ERP_TXT_CAB": null,
				"ERP_TXT_MON": null
			};

			let o_t_fac_det = [];
			let o_llave_tfd = {};
			vector_1.forEach(reg => {
				o_llave_tfd = {};
				o_llave_tfd.POS_DOC = parseInt(reg.POS_FACTURA);
				o_llave_tfd.CANTIDAD = parseFloat(reg.CANTIDAD).toFixed(2);
				o_llave_tfd.UND_MED = reg.UND_MED;
				o_llave_tfd.VV_ITEM = parseFloat(reg.PRE_VENTA).toFixed(2);
				o_llave_tfd.MON_VV_ITEM = SOHeader.MONEDA;
				o_llave_tfd.VV_ITEM_INCTAX = parseFloat(reg.PRECIO_NETO).toFixed(2);
				o_llave_tfd.MON_VV_ITEM_INCTAX = SOHeader.MONEDA;
				o_llave_tfd.PU_ITEM = parseFloat(reg.PRE_UNI).toFixed(2);
				o_llave_tfd.MON_PU_ITEM = SOHeader.MONEDA;
				o_llave_tfd.COD_ITEM = reg.CODIGO;
				o_llave_tfd.DESC_ITEM = reg.DESCRIPCION;
				o_llave_tfd.COD_ITEM_ER = null;
				o_llave_tfd.CAT_TAX1 = "";
				o_llave_tfd.TOTAL_TAX1 = parseFloat(reg.PRECIO_NETO).toFixed(2) - parseFloat(reg.PRE_VENTA).toFixed(2);
				o_llave_tfd.MON_TAX1 = SOHeader.MONEDA;
				o_llave_tfd.POR_TAX1 = null;
				o_llave_tfd.CAT_TAX2 = null;
				o_llave_tfd.TOTAL_TAX2 = null;
				o_llave_tfd.MON_TAX2 = null;
				o_llave_tfd.POR_TAX2 = null;
				o_llave_tfd.ERP_OBJCO_TYPE = null;
				o_llave_tfd.ERP_OBJCO = null;
				o_t_fac_det.push(o_llave_tfd)
			});

			let o_t_fac_pos = [];
			let o_llave_tfp = {};
			let o_cont = 1;
			vector_2.forEach(reg => {
				o_llave_tfp = {};
				o_llave_tfp.POS_DOC = parseInt(reg.POS_FACTURA);
				o_llave_tfp.POS_REL = o_cont.toString();
				o_llave_tfp.SOCIEDAD = oModel.getProperty("/usuarioSociedad");
				o_llave_tfp.NIF_EMP_USR = reg.US_RUC;
				o_llave_tfp.TIPO_DOC_ING = SOHeader.TIPO_CARGA;
				o_llave_tfp.DOC_ING = SOHeader.TIPO_DOC + "-" + SOHeader.ID_FACTURA;
				o_llave_tfp.DOC_ING_ANO = reg.DE_ANO;
				o_llave_tfp.POS_ING = parseInt(reg.DE_POS_DOC_MATERIAL);
				o_t_fac_pos.push(o_llave_tfp)
				o_cont++;
			});

			console.log(o_new_t_fac)
			console.log(o_t_fac_det)
			console.log(o_t_fac_pos)

			let oEnvOdata = {
				"METHOD": "C",
				"T_DOC": o_new_t_fac,
				"T_DOC_DET": o_t_fac_det,
				"T_DOC_REL": [],
				"T_ADJ": o_vector_doc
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
						this.getView().setBusy(false);
						this.getRouter().navTo("Vista_Menu_Principal");
						var dialog = new sap.m.Dialog({
							title: "Mensaje de Exito",
							type: "Message",
							state: "Success",
							icon: "sap-icon://accept",
							content: new sap.m.Text({
								text: "Se registró correctamente la factura " + SOHeader.ID_FACTURA + " para el usuario " + SOHeader.US_RUC + "."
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
					}.bind(this),
					error: function (data) {
						console.log("AJAX ERROR");
						this.getView().setBusy(false);
						var dialog = new sap.m.Dialog({
							title: "Mensaje de Error",
							type: "Message",
							state: "Error",
							icon: "sap-icon://accept",
							content: new sap.m.Text({
								text: "La factura no fue cargada correctamente, por favor volver a intentar."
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
		},

		validarSunat: function () {
			var oThis = this;
			var oView = oThis.getView();
			var oModel = oView.getModel("myParam");
			var importe = parseFloat(this.getView().byId("idImporteTotal").getValue().trim()).toFixed(2);
			var ruc = oModel.getProperty("/listItemCabeceraFactura/4/value").trim();
			var tipoDoc = oModel.getProperty("/listItemCabeceraFactura/5/value").trim();
			var fecEmision = oModel.getProperty("/listItemCabeceraFactura/1/value").trim();
			fecEmision = fecEmision.split("-");
			var dia = fecEmision[2];
			var mes = fecEmision[1];
			var ano = fecEmision[0];
			fecEmision = dia + "/" + mes + "/" + ano;
			var description = oModel.getProperty("/pages/0/description");
			description = description.split("-");
			var parte1 = description[0];
			var parte2 = description[1];

			var dato = {
				"ID": 1,
				"numRuc": ruc,
				"codComp": tipoDoc,
				"numeroSerie": parte1,
				"numero": parte2,
				"fechaEmision": fecEmision,
				"monto": importe
			};
			console.log(dato);
			dato = JSON.stringify(dato);

			var oEnvOdata = {
				"numRuc": ruc,
				"codComp": tipoDoc,
				"numeroSerie": parte1,
				"numero": parte2,
				"fechaEmision": fecEmision,
				"monto": importe,
				"B64_ADJ": oModel.getProperty("/listDocumentoXMLbinario")
			};
			console.log(oEnvOdata);

			// PARAMETRO SOLO PARA ADMIN
			let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
			let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

			var oHeaders = { 'X-CSRF-Token': this.token };
			if (this.varEstadoSunat1 === "X") {
				new Promise((resolve, reject) => {
					$.ajax('/dms/postValExt.php?SOC=' + oModel.getProperty("/usuarioSociedad") + o_param_tipo_de_usuario, {
						async: false,
						method: 'POST',
						headers: oHeaders,
						data: oEnvOdata ? JSON.stringify(oEnvOdata) : undefined,
						cache: false,
						success: function (response) {
							console.log("response: ", response);

							let oDataValidaciones = {
								estadoCp: response.E1.SUCCESS,
								estadoRuc: response.E2.SUCCESS,
								condDomiRuc: response.E3.SUCCESS,
								estadoFir: response.E4.SUCCESS,
							}

							var varCampoEstadoCp = "Estado del comprobante a la fecha de la consulta       :     ";
							var varCampoEstadoRuc = "Estado del contribuyente a la fecha de emisión         :     ";
							var varCampoCondDomiRuc = "Condición de domicilio a la fecha de emisión           :     ";
							var varCampoEstadoFirma = "Estado de la validación de la firma del comprobante           :     ";
							var oResultados = oDataValidaciones;

							// Numero de Registros para la tabla Añadir
							var vector = [];
							var resultado = {};
							this.varContValidar = 0; // MAURO 20211014

							if (oResultados.estadoCp) {
								resultado.clistResultadosDato = varCampoEstadoCp + "ACEPTADO";
								this.getView().byId("idValidacionFacySunat1").setText("Estado del comprobante a la fecha de la consulta : ACEPTADO.");
								this.getView().byId("idValidacionFacySunat1").setType("Success");
								this.varContValidar++;
							} else {
								resultado.clistResultadosDato = varCampoEstadoCp + "NO ACEPTADO";
								this.getView().byId("idValidacionFacySunat1").setText("Estado del comprobante a la fecha de la consulta : NO ACEPTADO.");
								this.getView().byId("idValidacionFacySunat1").setType("Error");
							}
							vector.push(resultado);

							resultado = {};
							if (oResultados.estadoRuc) {
								resultado.clistResultadosDato = varCampoEstadoRuc + "ACTIVO";
								this.getView().byId("idValidacionFacySunat2").setText("Estado del contribuyente a la fecha de emisión : ACTIVO.");
								this.getView().byId("idValidacionFacySunat2").setType("Success");
								this.varContValidar++;
							} else {
								resultado.clistResultadosDato = varCampoEstadoRuc + "NO ACTIVO";
								this.getView().byId("idValidacionFacySunat2").setText("Estado del contribuyente a la fecha de emisión : NO ACTIVO.");
								this.getView().byId("idValidacionFacySunat2").setType("Error");
							}
							vector.push(resultado);

							resultado = {};
							if (oResultados.condDomiRuc) {
								resultado.clistResultadosDato = varCampoCondDomiRuc + "HABIDO";
								this.getView().byId("idValidacionFacySunat3").setText("Condición de domicilio a la fecha de emisión : HABIDO.");
								this.getView().byId("idValidacionFacySunat3").setType("Success");
								this.varContValidar++;
							} else {
								resultado.clistResultadosDato = varCampoCondDomiRuc + "NO HABIDO";
								this.getView().byId("idValidacionFacySunat3").setText("Condición de domicilio a la fecha de emisión : NO HABIDO.");
								this.getView().byId("idValidacionFacySunat3").setType("Error");
							}
							vector.push(resultado);

							resultado = {};
							if (oResultados.estadoFir) {
								resultado.clistResultadosDato = varCampoEstadoFirma + "VALIDO";
								this.getView().byId("idValidacionFacySunat4").setText("Estado de la validación de la firma del comprobante : VALIDO.");
								this.getView().byId("idValidacionFacySunat4").setType("Success");
								this.varContValidar++;
							} else {
								resultado.clistResultadosDato = varCampoEstadoFirma + "NO VALIDO";
								this.getView().byId("idValidacionFacySunat4").setText("Estado de la validación de la firma del comprobante : NO VALIDO.");
								this.getView().byId("idValidacionFacySunat4").setType("Error");
							}
							vector.push(resultado);
							console.log(vector);

							oModel.setProperty("/listResultados", vector);

						}.bind(this),
						error: function (data) {
							console.log("AJAX ERROR: ", data);
							this.getView().byId("idValidacionFacySunat1").setText("Estado del comprobante a la fecha de la consulta : ERROR.");
							this.getView().byId("idValidacionFacySunat1").setType("Warning");
							this.getView().byId("idValidacionFacySunat2").setText("Estado del contribuyente a la fecha de emisión : ERROR.");
							this.getView().byId("idValidacionFacySunat2").setType("Warning");
							this.getView().byId("idValidacionFacySunat3").setText("Condición de domicilio a la fecha de emisión : ERROR.");
							this.getView().byId("idValidacionFacySunat3").setType("Warning");
							this.getView().byId("idValidacionFacySunat4").setText("Estado de la validación de la firma del comprobante : ERROR.");
							this.getView().byId("idValidacionFacySunat4").setType("Warning");
						}.bind(this)
					});
				});
			} else {
				this.getView().byId("idValidacionFacySunat1").setType("Success");
				this.getView().byId("idValidacionFacySunat2").setType("Success");
				this.getView().byId("idValidacionFacySunat3").setType("Success");
				this.getView().byId("idValidacionFacySunat4").setType("Success");
			}
		},

		encode_utf8: function (s) {
			return unescape(encodeURIComponent(s));
		},

		funDatosXMLInsertado: function () {

			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var file = this._file;

			var vector = [];
			var llave = {};

			var archivoValidar = file.name;
			var fileTexto = file.name;
			archivoValidar = archivoValidar.split(".");
			var formatoTexto = "." + archivoValidar[archivoValidar.length - 1];
			fileTexto = fileTexto.substring(0, fileTexto.length - formatoTexto.length);
			var textoUtf8 = this.encode_utf8(fileTexto);

			var archivoValidar2 = file.name;
			console.log(archivoValidar2);

			var cont = 0;

			llave.clistTabDocuArchivo = file;
			llave.clistTabDocuEstado = "Documento Válido";
			llave.clistTabDocuExension = file.type;

			var fecha = file.lastModifiedDate;
			var diaFile = fecha.getDate();
			var mesFile = fecha.getMonth() + 1;
			var minutosFile = fecha.getMinutes();
			var segundosFile = fecha.getSeconds();
			diaFile = diaFile.toString();
			mesFile = mesFile.toString();
			minutosFile = minutosFile.toString();
			segundosFile = segundosFile.toString();
			if (diaFile.length === 1) {
				diaFile = "0" + diaFile;
			}
			if (mesFile.length === 1) {
				mesFile = "0" + mesFile;
			}
			if (minutosFile.length === 1) {
				minutosFile = "0" + minutosFile;
			}
			if (segundosFile.length === 1) {
				segundosFile = "0" + segundosFile;
			}
			var date = fecha.getFullYear() + '/' + mesFile + '/' + diaFile;
			var time = fecha.getHours() + ":" + minutosFile + ":" + segundosFile;

			llave.clistTabDocuFecha = date;
			llave.clistTabDocuHora = time;

			//llave.clistTabDocuNombreArch = file.name;
			if (cont === 0) {
				llave.clistTabDocuNombreArch = file.name;
			} else {
				cont++;
				var filename = file.name;
				filename = filename.split(".");
				var formatoTexto2 = filename[filename.length - 1];
				var fileTexto2 = file.name;
				formatoTexto2 = formatoTexto2.length + 1;
				fileTexto2 = fileTexto2.substring(0, fileTexto2.length - formatoTexto2);
				llave.clistTabDocuNombreArch = fileTexto2 + " (" + cont + ")." + filename[filename.length - 1];
			}
			var varlistTabDocuNombreArch = file.name;

			var vartxt1 = "";
			var vectortxt1 = [];
			var llavetxt1 = {};
			for (var k = 0; k < varlistTabDocuNombreArch.length; k++) {
				if (varlistTabDocuNombreArch.substring(k, k + 1) !== "-") {
					vartxt1 = vartxt1 + varlistTabDocuNombreArch.substring(k, k + 1);
				}
				if (varlistTabDocuNombreArch.substring(k, k + 1) === "-" || k === varlistTabDocuNombreArch.length - 1) {
					llavetxt1 = {};
					llavetxt1.Dato = vartxt1;
					vectortxt1.push(llavetxt1);
					vartxt1 = "";
				}
			}

			llave.clistTabDocuRUC = vectortxt1[0].Dato;
			llave.clistTabDocuTipo = vectortxt1[1].Dato;
			llave.clistTabDocuSerie = vectortxt1[2].Dato;
			llave.clistTabDocuNumero = vectortxt1[3].Dato.substring(0, vectortxt1[3].Dato.length - 4);
			llave.clistTabDocuNumeroComprobante = vectortxt1[2].Dato + "-" + vectortxt1[3].Dato.substring(0, vectortxt1[3].Dato.length - 4);

			llave.clistTabDocuTamano = (parseFloat(file.size) / 1024).toFixed(2) + " KB";
			llave.clistTabDocuTamanoNum = (parseFloat(file.size).toFixed(2) / 1024).toString();

			////////////////////////// Binario /////////////////////////////////
			var that = this;
			if (!FileReader.prototype.readAsBinaryString) {
				FileReader.prototype.readAsBinaryString = function (fileData) {
					var binary = "";
					var reader = new FileReader();
					reader.onload = function (e) {
						var bytes = new Uint8Array(reader.result);
						var length = bytes.byteLength;
						for (var i = 0; i < length; i++) {
							binary += String.fromCharCode(bytes[i]);
						}
						that.base64ConversionRes = btoa(binary);
						sap.ui.getCore().fileUploadArr.push({
							"DocumentType": "001",
							"MimeType": file.type,
							"FileName": file.name,
							"Content": that.base64ConversionRes
						});
					};
					reader.readAsArrayBuffer(fileData);
				};
			}

			var reader = new FileReader();
			reader.onload = function (readerEvt) {
				var binaryString = readerEvt.target.result;
				that.base64ConversionRes = btoa(binaryString);
				llave.clistTabBinario = that.base64ConversionRes;
			}.bind(this);
			reader.readAsBinaryString(file);
			////////////////////////// Binario /////////////////////////////////

			vector.push(llave);
			vector = this.fun_eli_dupli_doc_tabla(vector);
			oModel.setProperty("/listTablaDocumentos", vector);
			/*}.bind(this),
			error: function (err) {
				sap.m.MessageToast.show("No se pudo cargar el documento " + file.name + ".");
				dialog.setBusy(false);
			}.bind(this)
		});*/
		},

		fun_validar_doc_tabla: function (s_name) {

			var oModel = this.getView().getModel("myParam");
			var oDocumentosSustentos = oModel.getProperty("/listTablaDocumentos");

			var o_existe = false;
			for (var i = 0; i < oDocumentosSustentos.length; i++) {
				if (oDocumentosSustentos[i].clistTabDocuNombreArch === s_name) {
					o_existe = true;
				}
			}

			return o_existe;
		},

		fun_eli_dupli_doc_tabla: function (arr) { // MAURO 20211014
			return arr.reduce(function (p, c) {

				// create an identifying id from the object values
				var id = [c.clistTabDocuNombreArch].join('|');

				// if the id is not found in the temp array
				// add the object to the output array
				// and add the key to the temp array
				if (p.temp.indexOf(id) === -1) {
					p.out.push(c);
					p.temp.push(id);
				}
				return p;

				// return the deduped array
			}, {
				temp: [],
				out: []
			}).out;
		},

		btnAnadirDocSus2: function () {

			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");
			var myParam = this.getView().getModel("myParam");

			var varSelecTipoCarga = this.getView().byId("idComboTipo").getSelectedItem().getKey();

			// Selecciona cuales son los Documentos Obligatorios
			var varDocumentosObli = "Otros";
			var varDocumentosNoObli = "( PL - RP ) pdf, para nota de débito es: ( PL - RP - EF ) u OD para otros tipos de documentos";
			if (varSelecTipoCarga === "M") {
				varDocumentosObli = "( 01 - CR ) xml y ( 01 ) pdf; para nota de débito es: ( 08 - CR ) xml y ( 08 )";
			}

			// Tabla de Documentos
			var oTablepdf = new sap.ui.table.Table("idListaDocumentos", {
				visibleRowCount: 7,
				alternateRowColors: true,
				selectionMode: "None",
				width: "100%",
				rows: "{myParam>/listTablaDocumentos}"
			});
			/*oTablepdf.addColumn(new sap.ui.table.Column({
				width: "4rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Cant."
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuCant}"
				})
			}));*/
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "4rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Tipo"
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuTipo}"
				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "10rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "RUC"
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuRUC}"
				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "10rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Número"
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuNumeroComprobante}"
				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "7rem",
				hAlign: "Center",
				visible: false,
				label: new sap.m.Text({
					text: "Num. Serie"
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuSerie}"
				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "10rem",
				hAlign: "Center",
				visible: false,
				label: new sap.m.Text({
					text: "Num. Comprobante"
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuNumero}"
				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "8rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Tamaño"
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuTamano}"
				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "7rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Extensión"
				}),
				template: new sap.m.Text({
					text: "{myParam>clistTabDocuExension}"
				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "18rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Estado"
				}),
				template: new sap.m.ObjectStatus({
					text: "{myParam>clistTabDocuEstado}",
					state: {
						path: "myParam>clistTabDocuEstado",
						formatter: function (total) {

							if (total === "Documento Válido") {
								return "Success";
							} else {
								return "Error";
							}
						}.bind(this)
					}

				})
			}));
			oTablepdf.addColumn(new sap.ui.table.Column({
				width: "3rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: ""
				}),
				template: new sap.m.Button({
					width: "100%",
					type: "Reject",
					icon: "sap-icon://delete",
					press: function (oEvent) {

						// Obtener los datos del Item selecconados
						var oItem = oEvent.getSource();
						var oContext = oItem.getBindingContext("myParam");

						// Obtener el ID principal de lo seleccionado
						var vEliLaborID = oContext.getPath();
						var varId = vEliLaborID;
						var vEliLaborIDNew = varId.substring(vEliLaborID.length, vEliLaborID.length - 1);

						if (vEliLaborIDNew !== "0") {
							// Procedimiento
							var oEmployees = oModel.getProperty("/listTablaDocumentos");

							oEmployees.splice(vEliLaborIDNew, 1);

							// Actualizar la tabla listLabores
							oModel.setProperty("/listTablaDocumentos", oEmployees);

							// Contar Registros
							sap.ui.getCore().byId("idContarDocumentTbl").setText("Cantidad de Registros: (" + oModel.getProperty(
								"/listTablaDocumentos").length + ")");
						} else {
							sap.m.MessageToast.show("No se puede eliminar el documento XML");
						}
					}
				})
			}));

			oTablepdf.setModel(myParam, "myParam");

			oThis = this;
			var dialog = new sap.m.Dialog({
				title: 'Carga de Documentos Sustentos',
				contentWidth: "1120px",
				type: 'Message',
				state: 'Success',
				content: [
					new sap.m.Label({
						text: "Documentos",
						design: "Bold",
						width: "100%"
					}),
					new sap.ui.unified.FileUploader("idDocumentos", {
						name: "myFileUpload1",
						uploadUrl: "uploadUrl1",
						tooltip: "Subir Documento",
						width: "70%",
						placeholder: "Archivos",
						multiple: true,
						change: async function (e) {
							console.log("Aceptar");
							dialog.setBusy(true); //20250925
							sap.ui.getCore().byId("idAceptarM").setEnabled(true);

							var aNewFiles = e.getParameter("files"); // array de File
							var oModel = this.getView().getModel("myParam");
							var aCurrentFiles = [];

							// Procesar cada archivo -> leer binario
							for (let file of aNewFiles) {
								let arrayBuffer = await file.arrayBuffer();
								let uint8Array = new Uint8Array(arrayBuffer);

								// Convertir a Base64
								let binaryString = "";
								for (let i = 0; i < uint8Array.length; i++) {
									binaryString += String.fromCharCode(uint8Array[i]);
								}
								let base64 = btoa(binaryString);

								aCurrentFiles.push({
									name: file.name,
									size: file.size,
									type: file.type,
									lastModified: file.lastModified,
									lastModifiedDate: file.lastModifiedDate,
									binary: base64   // contenido en Base64
								});
							}

							// Guardar todo en el modelo
							oModel.setProperty("/listSDocumentosSustentos", aCurrentFiles);

							console.log("Documentos acumulados con binario:", oModel.getProperty("/listSDocumentosSustentos"));
							dialog.setBusy(false); //20250925
						}.bind(this),
						//fileType: ["pdf", "doc", "xml"],
						buttonText: "Buscar",
						style: "Transparent",
						icon: "sap-icon://laptop"
					}),
					new sap.m.Label({
						text: "",
						width: "3%"
					}),
					new sap.m.Button("idAceptarM", {
						text: "Subir",
						width: "27%",
						type: "Emphasized",
						press: async function () {
							dialog.setBusy(true);

							var inputs = [
								sap.ui.getCore().byId("idDocumentos")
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

								var oModel = this.getView().getModel("myParam");
								var oDocumentosSustentos = oModel.getProperty("/listSDocumentosSustentos");

								this.o_doc_si_existe = 0;
								this.o_doc_no_existe = 0;
								var o_vector_dos = [];
								var o_llave_dos = {};
								for (var i = 0; i < oDocumentosSustentos.length; i++) {

									var file = oDocumentosSustentos[i];
									var reg = oDocumentosSustentos[i];

									var varTamanoDeArchivo = file.size;

									var o_validar_doc_tabla = this.fun_validar_doc_tabla(file.name);

									if (!o_validar_doc_tabla) {

										if (varTamanoDeArchivo !== 0) {
											sap.ui.getCore().byId("idAceptarM").setEnabled(true);

											var varNameDoc = reg.name;

											var vartxt1 = "";
											var vectortxt1 = [];
											var llavetxt1 = {};
											for (var k = 0; k < varNameDoc.length; k++) {
												if (varNameDoc.substring(k, k + 1) !== "-") {
													vartxt1 = vartxt1 + varNameDoc.substring(k, k + 1);
												}
												if (varNameDoc.substring(k, k + 1) === "-" || k === varNameDoc.length - 1) {
													llavetxt1 = {};
													llavetxt1.Dato = vartxt1;
													vectortxt1.push(llavetxt1);
													vartxt1 = "";
												}
											}

											let o_num_parametros = vectortxt1.length; //MM-20250820

											if (o_num_parametros === 3) { //MM-20250820

												// Extraer los Datos de cabecera de la factura
												var numComprFact = oModel.getProperty("/pages/0/description");

												var vartxt2 = "";
												var vectortxt2 = [];
												var llavetxt2 = {};
												for (var k = 0; k < numComprFact.length; k++) {
													if (numComprFact.substring(k, k + 1) !== "-") {
														vartxt2 = vartxt2 + numComprFact.substring(k, k + 1);
													}
													if (numComprFact.substring(k, k + 1) === "-" || k === numComprFact.length - 1) {
														llavetxt2 = {};
														llavetxt2.Dato = vartxt2;
														vectortxt2.push(llavetxt2);
														vartxt2 = "";
													}
												}

												var docSerieComp = vectortxt2[0].Dato;
												var docNumeroComp = parseInt(vectortxt2[1].Dato, 10).toString();
												var docRUCComp = oModel.getProperty("/listItemCabeceraFactura/4/value");
												var docTipoComp = oModel.getProperty("/listItemCabeceraFactura/5/value");

												var vector = oModel.getProperty("/listTablaDocumentos");

												var varContadorValidor = oThis.funValidarDocumentos(vector, file, o_num_parametros); //20250821

												if (varContadorValidor === 0) {
													var archivoValidar = file.name;
													var fileTexto = file.name;
													archivoValidar = archivoValidar.split(".");
													var formatoTexto = "." + archivoValidar[archivoValidar.length - 1];
													fileTexto = fileTexto.substring(0, fileTexto.length - formatoTexto.length);
													var textoUtf8 = this.encode_utf8(fileTexto);

													var archivoValidar2 = file.name;
													console.log(archivoValidar2);

													var cont = 0;
													var llave = {};
													var varUltimoValor = vectortxt1[vectortxt1.length - 1].Dato.substring(0, vectortxt1[vectortxt1.length - 1].Dato.length -
														4);
													varUltimoValor = parseInt(varUltimoValor, 10).toString();

													var varTamTblTipoComp = oModel.getProperty("/listTipoComprobante").length;
													for (var ii = 0; ii < vectortxt1.length; ii++) {

														/* if (vectortxt1[ii].Dato === docSerieComp) {
															llave.clistTabDocuSerie = docSerieComp;
														}
														if (varUltimoValor === docNumeroComp) {
															llave.clistTabDocuNumero = docNumeroComp;
														} */
														if (vectortxt1[ii].Dato === docRUCComp) {
															llave.clistTabDocuRUC = docRUCComp;
														}
													}

													var fileDoc = reg;
													llave.clistTabDocuArchivo = fileDoc;
													if (cont === 0) {
														llave.clistTabDocuNombreArch = fileDoc.name;
													} else {
														cont++;
														var filename = fileDoc.name;
														filename = filename.split(".");
														var formatoTexto2 = filename[filename.length - 1];
														var fileTexto2 = fileDoc.name;
														formatoTexto2 = formatoTexto2.length + 1;
														fileTexto2 = fileTexto2.substring(0, fileTexto2.length - formatoTexto2);
														llave.clistTabDocuNombreArch = fileTexto2 + " (" + cont + ")." + filename[filename.length - 1];
													}

													llave.clistTabDocuTipo = vectortxt1[1].Dato;
													llave.clistTabDocuNumeroComprobante = varUltimoValor;

													var fecha = fileDoc.lastModifiedDate;
													var diaFile = fecha.getDate();
													var mesFile = fecha.getMonth() + 1;
													var minutosFile = fecha.getMinutes();
													var segundosFile = fecha.getSeconds();
													diaFile = diaFile.toString();
													mesFile = mesFile.toString();
													minutosFile = minutosFile.toString();
													segundosFile = segundosFile.toString();
													if (diaFile.length === 1) {
														diaFile = "0" + diaFile;
													}
													if (mesFile.length === 1) {
														mesFile = "0" + mesFile;
													}
													if (minutosFile.length === 1) {
														minutosFile = "0" + minutosFile;
													}
													if (segundosFile.length === 1) {
														segundosFile = "0" + segundosFile;
													}
													var date = fecha.getFullYear() + '/' + mesFile + '/' + diaFile;
													var time = fecha.getHours() + ":" + minutosFile + ":" + segundosFile;

													llave.clistTabDocuFecha = date;
													llave.clistTabDocuHora = time;

													var varContError = 0;
													llave.clistTabDocuEstado = "Documento Válido";
													/* if (llave.clistTabDocuSerie === docSerieComp) { } else {
														llave.clistTabDocuEstado = "Num. de Serie inválido";
														varContError++;
													}

													if (llave.clistTabDocuNumero === docNumeroComp) { } else {
														llave.clistTabDocuEstado = "Num. de Comprobante inválido";
														varContError++;
													} */

													if (llave.clistTabDocuRUC === docRUCComp) { } else {
														llave.clistTabDocuEstado = "Num de RUC inválido";
														varContError++;
													}

													const o_tipos_documentos = ["SU"];
													if (o_tipos_documentos.includes(vectortxt1[1].Dato)) { } else {
														llave.clistTabDocuEstado = "Nomenclatura inválida";
														varContError++;
													}

													llave.clistTabDocuTamano = (parseFloat(file.size) / 1024).toFixed(2) + " KB";
													llave.clistTabDocuTamanoNum = (parseFloat(file.size).toFixed(2) / 1024).toString();
													llave.clistTabDocuExension = file.type;

													llave.clistTabBinario = file.binary;
													vector.push(llave);
													vector = this.fun_eli_dupli_doc_tabla(vector);
													oModel.setProperty("/listTablaDocumentos", vector);
													sap.ui.getCore().byId("idContarDocumentTbl").setText("Cantidad de Registros: (" + vector.length + ")");
													dialog.setBusy(false);

												} else if (varContadorValidor === 2) {
													var dialog55 = new sap.m.Dialog({
														title: "Error",
														type: "Message",
														state: "Error",
														content: new sap.m.Text({
															text: "El nombre del documento no tiene la estructura correcta."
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
													dialog.setBusy(false);
												} else {
													var dialog55 = new sap.m.Dialog({
														title: "Alerta",
														type: "Message",
														state: "Warning",
														content: new sap.m.Text({
															text: "Se ha intentado subir un documento ya existente."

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
													dialog.setBusy(false);
												}
											} else if (o_num_parametros === 4) {

												// Extraer los Datos de cabecera de la factura
												var numComprFact = oModel.getProperty("/pages/0/description");

												var vartxt2 = "";
												var vectortxt2 = [];
												var llavetxt2 = {};
												for (var k = 0; k < numComprFact.length; k++) {
													if (numComprFact.substring(k, k + 1) !== "-") {
														vartxt2 = vartxt2 + numComprFact.substring(k, k + 1);
													}
													if (numComprFact.substring(k, k + 1) === "-" || k === numComprFact.length - 1) {
														llavetxt2 = {};
														llavetxt2.Dato = vartxt2;
														vectortxt2.push(llavetxt2);
														vartxt2 = "";
													}
												}

												var docSerieComp = vectortxt2[0].Dato;
												var docNumeroComp = parseInt(vectortxt2[1].Dato, 10).toString();
												var docRUCComp = oModel.getProperty("/listItemCabeceraFactura/4/value");
												var docTipoComp = oModel.getProperty("/listItemCabeceraFactura/5/value");

												var vector = oModel.getProperty("/listTablaDocumentos");

												var varContadorValidor = oThis.funValidarDocumentos(vector, file, o_num_parametros); //20250821

												if (varContadorValidor === 0) {
													var archivoValidar = file.name;
													var fileTexto = file.name;
													archivoValidar = archivoValidar.split(".");
													var formatoTexto = "." + archivoValidar[archivoValidar.length - 1];
													fileTexto = fileTexto.substring(0, fileTexto.length - formatoTexto.length);
													var textoUtf8 = this.encode_utf8(fileTexto);

													var archivoValidar2 = file.name;
													console.log(archivoValidar2);

													var cont = 0;
													var llave = {};
													var varUltimoValor = vectortxt1[vectortxt1.length - 1].Dato.substring(0, vectortxt1[vectortxt1.length - 1].Dato.length -
														4);
													varUltimoValor = parseInt(varUltimoValor, 10).toString();

													var varTamTblTipoComp = oModel.getProperty("/listTipoComprobante").length;
													for (var ii = 0; ii < vectortxt1.length; ii++) {

														/* if (vectortxt1[ii].Dato === docSerieComp) {
															llave.clistTabDocuSerie = docSerieComp;
														}
														if (varUltimoValor === docNumeroComp) {
															llave.clistTabDocuNumero = docNumeroComp;
														} */
														if (vectortxt1[ii].Dato === docRUCComp) {
															llave.clistTabDocuRUC = docRUCComp;
														}
													}

													var fileDoc = reg;
													llave.clistTabDocuArchivo = fileDoc;
													if (cont === 0) {
														llave.clistTabDocuNombreArch = fileDoc.name;
													} else {
														cont++;
														var filename = fileDoc.name;
														filename = filename.split(".");
														var formatoTexto2 = filename[filename.length - 1];
														var fileTexto2 = fileDoc.name;
														formatoTexto2 = formatoTexto2.length + 1;
														fileTexto2 = fileTexto2.substring(0, fileTexto2.length - formatoTexto2);
														llave.clistTabDocuNombreArch = fileTexto2 + " (" + cont + ")." + filename[filename.length - 1];
													}

													llave.clistTabDocuTipo = vectortxt1[1].Dato;
													llave.clistTabDocuNumeroComprobante = vectortxt1[2].Dato + "-" + vectortxt1[3].Dato.substring(0, vectortxt1[3].Dato.length - 4);

													var fecha = fileDoc.lastModifiedDate;
													var diaFile = fecha.getDate();
													var mesFile = fecha.getMonth() + 1;
													var minutosFile = fecha.getMinutes();
													var segundosFile = fecha.getSeconds();
													diaFile = diaFile.toString();
													mesFile = mesFile.toString();
													minutosFile = minutosFile.toString();
													segundosFile = segundosFile.toString();
													if (diaFile.length === 1) {
														diaFile = "0" + diaFile;
													}
													if (mesFile.length === 1) {
														mesFile = "0" + mesFile;
													}
													if (minutosFile.length === 1) {
														minutosFile = "0" + minutosFile;
													}
													if (segundosFile.length === 1) {
														segundosFile = "0" + segundosFile;
													}
													var date = fecha.getFullYear() + '/' + mesFile + '/' + diaFile;
													var time = fecha.getHours() + ":" + minutosFile + ":" + segundosFile;

													llave.clistTabDocuFecha = date;
													llave.clistTabDocuHora = time;

													var varContError = 0;
													var varMenssageError = null;
													llave.clistTabDocuEstado = "Documento Válido";
													/* if (llave.clistTabDocuSerie === docSerieComp) { } else {
														llave.clistTabDocuEstado = "Num. de Serie inválido";
														varMenssageError = "El Número de Serie no coincide con el de la Factura";
														varContError++;
													}

													if (llave.clistTabDocuNumero === docNumeroComp) { } else {
														llave.clistTabDocuEstado = "Num. de Comprobante inválido";
														varMenssageError = "El Número de Comprobante no coincide con el de la Factura";
														varContError++;
													} */

													if (llave.clistTabDocuRUC === docRUCComp) { } else {
														llave.clistTabDocuEstado = "Num de RUC inválido";
														varMenssageError = "El Número de RUC no coincide con el RUC de Usuario";
														varContError++;
													}

													const o_tipos_documentos = ["01", "07", "08", "CR"];
													if (o_tipos_documentos.includes(vectortxt1[1].Dato)) { } else {
														llave.clistTabDocuEstado = "Nomenclatura inválida";
														varContError++;
													}

													llave.clistTabDocuTamano = (parseFloat(file.size) / 1024).toFixed(2) + " KB";
													llave.clistTabDocuTamanoNum = (parseFloat(file.size).toFixed(2) / 1024).toString();
													llave.clistTabDocuExension = file.type;

													llave.clistTabBinario = file.binary;
													vector.push(llave);
													vector = this.fun_eli_dupli_doc_tabla(vector);
													oModel.setProperty("/listTablaDocumentos", vector);
													sap.ui.getCore().byId("idContarDocumentTbl").setText("Cantidad de Registros: (" + vector.length + ")");
													dialog.setBusy(false);

												} else if (varContadorValidor === 2) {
													var dialog55 = new sap.m.Dialog({
														title: "Error",
														type: "Message",
														state: "Error",
														content: new sap.m.Text({
															text: "El nombre del documento no tiene la estructura correcta."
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
													dialog.setBusy(false);
												} else {
													var dialog55 = new sap.m.Dialog({
														title: "Alerta",
														type: "Message",
														state: "Warning",
														content: new sap.m.Text({
															text: "Se ha intentado subir un documento ya existente."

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
													dialog.setBusy(false);
												}
											} else { //MM-AJUSTES-20250917
												/* var fileDoc = reg;
												var vector = oModel.getProperty("/listTablaDocumentos");
												var llave = {};
												llave.clistTabDocuRUC = "";
												llave.clistTabDocuArchivo = fileDoc;
												llave.clistTabDocuNombreArch = fileDoc.name;
												llave.clistTabDocuTipo = "";
												llave.clistTabDocuNumeroComprobante = fileDoc.name;
												llave.clistTabDocuFecha = date;
												llave.clistTabDocuHora = time;
												llave.clistTabDocuEstado = "Nomenclatura inválida";
												llave.clistTabDocuTamano = (parseFloat(file.size) / 1024).toFixed(2) + " KB";
												llave.clistTabDocuTamanoNum = (parseFloat(file.size).toFixed(2) / 1024).toString();
												llave.clistTabDocuExension = file.type;
												llave.clistTabBinario = file.binary;
												vector.push(llave);
												vector = this.fun_eli_dupli_doc_tabla(vector);
												oModel.setProperty("/listTablaDocumentos", vector);
												sap.ui.getCore().byId("idContarDocumentTbl").setText("Cantidad de Registros: (" + vector.length + ")"); */
												MessageToast.show("El documento no tiene la nomenclatura correcta");
												dialog.setBusy(false);
											}

										} else {
											var dialog55 = new sap.m.Dialog({
												title: "Alerta",
												type: "Message",
												state: "Warning",
												content: new sap.m.Text({
													text: "Se requiere seleccionar un documento no vacío."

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
											dialog.setBusy(false);
										}

										this.o_doc_no_existe++;

										if ((this.o_doc_no_existe + this.o_doc_si_existe) === oDocumentosSustentos.length) {

											var o_texto_nom_dos = "";
											for (var i = 0; i < o_vector_dos.length; i++) {
												if (i === 0) {
													o_texto_nom_dos = o_texto_nom_dos + o_vector_dos[i].nombre;
												} else {
													o_texto_nom_dos = o_texto_nom_dos + ", " + o_vector_dos[i].nombre;
												}
											}

											if (this.o_doc_si_existe !== 0) {
												var dialog55 = new sap.m.Dialog({
													title: "Alerta",
													type: "Message",
													state: "Warning",
													content: new sap.m.Text({
														text: "Los documentos: (" + o_texto_nom_dos + ") ya existen en la tabla."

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
												dialog.setBusy(false);
											}
										}
									} else {
										this.o_doc_si_existe++;

										o_llave_dos = {};
										o_llave_dos.nombre = file.name;
										o_vector_dos.push(o_llave_dos);

										if ((this.o_doc_no_existe + this.o_doc_si_existe) === oDocumentosSustentos.length) {

											var o_texto_nom_dos = "";
											for (var i = 0; i < o_vector_dos.length; i++) {
												if (i === 0) {
													o_texto_nom_dos = o_texto_nom_dos + o_vector_dos[i].nombre;
												} else {
													o_texto_nom_dos = o_texto_nom_dos + ", " + o_vector_dos[i].nombre;
												}
											}

											if (this.o_doc_si_existe !== 0) {
												var dialog55 = new sap.m.Dialog({
													title: "Alerta",
													type: "Message",
													state: "Warning",
													content: new sap.m.Text({
														text: "Los documentos: (" + o_texto_nom_dos + ") ya existen en la tabla."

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
												dialog.setBusy(false);
											}
										}
									}
								}

							} else {
								var dialog55 = new sap.m.Dialog({
									title: "Alerta",
									type: "Message",
									state: "Warning",
									content: new sap.m.Text({
										text: "Se requiere seleccionar algún Documento."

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
								dialog.setBusy(false);
							}
						}.bind(this)
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					/* new sap.m.Label({
						text: "Tipos de Docs. Obligatorios     : " + varDocumentosObli,
						hAlign: "Center",
						width: "77%"
					}),
					new sap.m.Label({
						text: "",
						width: "23%"
					}),
					new sap.m.Label({
						text: "Tipos de Docs. No Obligatorios  : " + varDocumentosNoObli,
						hAlign: "Center",
						width: "80%"
					}),
					 */
					new sap.m.Label("idContarDocumentTbl", {
						text: "Cantidad de Documentos: (" + oModel.getProperty("/listTablaDocumentos").length + ")",
						width: "20%"
					}),
					new sap.m.Button({
						text: 'Tipos de documentos que debe subir',
						type: 'Emphasized',
						ariaHasPopup: "Dialog",
						press: function (oEvent) {
							var oButton = oEvent.getSource(),
								oView = this.getView();

							if (!this._pPopover) {
								this._pPopover = Fragment.load({
									name: "nsntpp.uisapui5ntppqas.view.popover.ppDocsMaterial",
									controller: this
								}).then(function (oPopover) {
									oView.addDependent(oPopover);

									let oData = [];
									oData = [
										{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
										{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
										{ TIPO: "SU", DESCRIPCION: "Sustento", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-SU-NNNNNNNNNN" },
										{ TIPO: "CR", DESCRIPCION: "Comprobante de retención", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-CR-SSSS-NNNNNNNN" }
									]

									var oModel = this.getView().getModel("myParam");
									oModel.setProperty("/oDataDocumentosSubir", oData);
									return oPopover;
								}.bind(this));
							}
							this._pPopover.then(function (oPopover) {
								oPopover.openBy(oButton);

								let oData = [];
								oData = [
									{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
									{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
									{ TIPO: "SU", DESCRIPCION: "Sustento", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-SU-NNNNNNNNNN" },
									{ TIPO: "CR", DESCRIPCION: "Comprobante de retención", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-CR-SSSS-NNNNNNNN" }
								]

								var oModel = this.getView().getModel("myParam");
								oModel.setProperty("/oDataDocumentosSubir", oData);
							}.bind(this));
						}.bind(this)
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					oTablepdf
				],
				beginButton: new sap.m.Button({
					text: 'Aceptar',
					type: 'Transparent',
					press: function () {

						var vartamtblDocOK = oModel.getProperty("/listTablaDocumentos").length;

						var varContNoEstado = 0;
						for (var j = 0; j < vartamtblDocOK; j++) {
							var opcFiltroEstadoOK = oModel.getProperty("/listTablaDocumentos/" + j + "/clistTabDocuEstado");
							if (opcFiltroEstadoOK !== "Documento Válido") {
								varContNoEstado++;
							}
						}

						/* var varContErrorBinario = 0;
						var matrizBin = [];
						var llaveBin = {};
						for (var z = 0; z < vartamtblDocOK; z++) {
							var opcFiltroErrorBinario = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabBinario").length;
							if (opcFiltroErrorBinario > 5000000) {
								varContErrorBinario++;
								llaveBin = {};
								llaveBin.clistTabDocuNombreArch = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuNombreArch");
								llaveBin.clistTabDocuTipo = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuTipo");
								llaveBin.clistTabDocuRUC = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuRUC");
								llaveBin.clistTabDocuSerie = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuSerie");
								llaveBin.clistTabDocuArchivo = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuArchivo");
								llaveBin.webkitRelativePath = oModel.getProperty("/listTablaDocumentos/" + z + "/webkitRelativePath");
								llaveBin.clistTabDocuNumero = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuNumero");
								llaveBin.clistTabDocuFecha = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuFecha");
								llaveBin.clistTabDocuHora = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuHora");
								llaveBin.clistTabDocuTamano = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuTamano");
								llaveBin.clistTabDocuTamanoNum = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuTamanoNum");
								llaveBin.clistTabDocuExension = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuExension");
								llaveBin.clistTabDocuEstado = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabDocuEstado");
								llaveBin.clistTabBinario = oModel.getProperty("/listTablaDocumentos/" + z + "/clistTabBinario");
								matrizBin.push(llaveBin);
							}
						}
						this.funActualizarEstadoDoc(matrizBin); */

						/* if (varContErrorBinario === 0) { */
						if (varContNoEstado === 0) {
							if (this.getView().byId("idComboTipo").getSelectedItem().getKey() === "O") {

								var contTipo = 0;
								for (var k = 0; k < vartamtblDocOK; k++) {
									var opcFiltro = oModel.getProperty("/listTablaDocumentos/" + k + "/clistTabDocuTipo");
									var opcFiltroExtension = oModel.getProperty("/listTablaDocumentos/" + k + "/clistTabDocuExension");

									if ((opcFiltro === "01" || opcFiltro === "07" || opcFiltro === "08") && opcFiltroExtension === "text/xml") {
										contTipo = contTipo + 1;
									}
									else if ((opcFiltro === "01" || opcFiltro === "07" || opcFiltro === "08") && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "SU" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
								}

								/* Validar Documentos */
								let o_vector_1 = [];
								let o_llave_1 = {};
								var vartamtblDocumentos = oModel.getProperty("/listTablaDocumentos")
								vartamtblDocumentos.forEach(reg => {
									o_llave_1 = {};
									o_llave_1.DESC_ADJ = reg.clistTabDocuNombreArch;
									o_vector_1.push(o_llave_1);
								});

								let oEnvOdata = {
									"T_ADJ": o_vector_1,
								}

								// PARAMETRO SOLO PARA ADMIN
								let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
								let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

								this.g_validar_documentos = "";
								var oHeaders = { 'X-CSRF-Token': this.token };
								new Promise((resolve, reject) => {
									$.ajax('/dms/postValAdj.php?SOC=' + oModel.getProperty("/usuarioSociedad") + "&TIP=" + this.getView().byId("idComboTipo").getSelectedItem().getKey() + o_param_tipo_de_usuario, {
										async: false,
										method: 'POST',
										headers: oHeaders,
										data: oEnvOdata ? JSON.stringify(oEnvOdata) : undefined,
										cache: false,
										success: function (response) {
											const obj = JSON.parse(response).VALIDATION_RESULT.OVERALL_SUCCESS;
											console.log(obj)

											this.g_validar_documentos = obj;

										}.bind(this),
										error: function (error) {
											const obj = JSON.parse(error);
											console.log(obj)
										}.bind(this)
									});
								});

								if (contTipo < 3 || this.g_validar_documentos !== "X") {

									var dialogMesage2 = new sap.m.Dialog({
										title: 'Alerta',
										type: 'Message',
										state: 'Warning',
										content: new sap.m.Text({
											text: 'Debe Ingresar todos los Documentos Sustentos Requeridos'
										}),
										beginButton: new sap.m.Button({
											text: 'Aceptar',
											type: 'Transparent',
											press: function () {
												this.getView().byId("idValidacionDoc").setText(
													"Se requiere asignar todos los Documentos Sustentos de la factura.");
												this.getView().byId("idValidacionDoc").setType("Warning");
												this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
												dialogMesage2.close();
											}.bind(this)
										}),
										afterClose: function () {
											dialogMesage2.destroy();
										}
									});
									this.varGlobalContDocu = contTipo;
									dialogMesage2.open();
									dialog.close();

									this.getView().byId("idValidacionDoc").setText("Se requiere asignar todos los Documentos Sustentos de la factura.");
									this.getView().byId("idValidacionDoc").setType("Warning");
									this.verificarAsignaciónPosFactura();
									this.varGlobalContDocu = contTipo;

								} else {

									var vattbl1 = oModel.getProperty("/listTablaDocumentos");
									oModel.setProperty("/listTablaDocumentosTemp", vattbl1);

									this.getView().byId("idValidacionDoc").setText("Todos los Documentos Sustentos de la factura asignadas.");
									this.getView().byId("idValidacionDoc").setType("Success");
									this.getView().byId("idFacturar").setEnabled(true);
									this.verificarAsignaciónPosFactura();
									this.varGlobalContDocu = contTipo;
									dialog.close();
								}
							}
						} else {
							var dialogMesage3 = new sap.m.Dialog({
								title: 'Alerta',
								type: 'Message',
								state: 'Error',
								content: new sap.m.Text({
									text: 'Uno de los Documentos tiene Error de Estado'
								}),
								beginButton: new sap.m.Button({
									text: 'Aceptar',
									type: 'Transparent',
									press: function () {
										dialogMesage3.close();
									}.bind(this)
								}),
								afterClose: function () {
									dialogMesage3.destroy();
								}
							});
							this.varGlobalContDocu = contTipo;
							dialogMesage3.open();
						}
						/* } else {
							var dialogMesage7 = new sap.m.Dialog({
								title: 'Alerta',
								type: 'Message',
								state: 'Error',
								contentWidth: '700px',
								content: [
									new sap.m.Text({
										text: 'Algunos documentos sobrepasaron el tamaño requerido, revisar el ',
										wrapping: true,
										width: "420px"
									}),
									new sap.m.Label({
										text: " estado ",
										wrapping: true,
										design: "Bold",
										width: "50px"
									}),
									new sap.m.Text({
										text: 'de cada documento.',
										wrapping: true,
										width: "150px"
									}),
								],
								beginButton: new sap.m.Button({
									text: 'Aceptar',
									type: 'Transparent',
									press: function () {
										dialogMesage7.close();
									}.bind(this)
								}),
								afterClose: function () {
									dialogMesage7.destroy();
								}
							});
							dialogMesage7.open();
						} */

					}.bind(this)
				}),
				/*endButton: new sap.m.Button({
					text: 'Cancelar',
					type: 'Transparent',
					press: function () {

						var vartamtblDocOK = oModel.getProperty("/listTablaDocumentos").length;
						if (this.varGlobalContDocu < 3) {
							oModel.setProperty("/listTablaDocumentos", []);
							this.getView().byId("idValidacionDoc").setText("Se requiere asignar todos los Documentos Sustentos de la factura.");
							this.getView().byId("idValidacionDoc").setType("Warning");
							this.getView().byId("idFacturar").setEnabled(false);
							dialog.close();
						} else {

							this.getView().byId("idValidacionDoc").setText("Todos los Documentos Sustentos de la factura asignadas.");
							this.getView().byId("idValidacionDoc").setType("Success");
							this.getView().byId("idFacturar").setEnabled(true);
							dialog.close();
						}

						var vattbl2 = oModel.getProperty("/listTablaDocumentosTemp");
						oModel.setProperty("/listTablaDocumentos", vattbl2);

						dialog.close();
					}.bind(this)
				}),*/
				afterClose: function () {
					dialog.destroy();
				}
			});
			dialog.open();
		},

		funActualizarEstadoDoc: function (matrix) {

			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var vartamtblDocOK = oModel.getProperty("/listTablaDocumentos").length;
			var vartamtblDocErr = matrix.length;

			var registro = {};
			var varContNoEstado = 0;
			for (var i = 0; i < vartamtblDocOK; i++) {
				var opcFiltroEstadoOK = oModel.getProperty("/listTablaDocumentos/" + i + "/clistTabDocuNombreArch");
				for (var j = 0; j < vartamtblDocErr; j++) {
					if (opcFiltroEstadoOK === matrix[j].clistTabDocuNombreArch) {
						var vItemObject = i;
						registro = {};
						registro.clistTabDocuArchivo = matrix[j].clistTabDocuArchivo;
						registro.webkitRelativePath = matrix[j].webkitRelativePath;
						registro.clistTabDocuFecha = matrix[j].clistTabDocuFecha;
						registro.clistTabDocuHora = matrix[j].clistTabDocuHora;
						registro.clistTabDocuTamanoNum = matrix[j].clistTabDocuTamanoNum;
						registro.clistTabBinario = matrix[j].clistTabBinario;
						registro.clistTabDocuTipo = matrix[j].clistTabDocuTipo;
						registro.clistTabDocuRUC = matrix[j].clistTabDocuRUC;
						registro.clistTabDocuSerie = matrix[j].clistTabDocuSerie;
						registro.clistTabDocuNumero = matrix[j].clistTabDocuNumero;
						registro.clistTabDocuTamano = matrix[j].clistTabDocuTamano;
						registro.clistTabDocuExension = matrix[j].clistTabDocuExension;
						registro.clistTabDocuEstado = "Documento Inválido (tamaño excedido)";
						var tblDocumentos = "/listTablaDocumentos/" + vItemObject;
						oModel.setProperty(tblDocumentos, registro);
					}
				}
			}
			sap.ui.getCore().byId("idListaDocumentos").getBinding("rows").refresh(true);
		},

		funValidarDocumentos: function (vector, file, tamanio) { //20250821
			try {

				var varName = file.name;
				var varExtension = file.type;

				var vartxt1 = "";
				var vectortxt1 = [];
				var llavetxt1 = {};
				for (var k = 0; k < varName.length; k++) {
					if (varName.substring(k, k + 1) !== "-") {
						vartxt1 = vartxt1 + varName.substring(k, k + 1);
					}
					if (varName.substring(k, k + 1) === "-" || k === varName.length - 1) {
						llavetxt1 = {};
						llavetxt1.Dato = vartxt1;
						vectortxt1.push(llavetxt1);
						vartxt1 = "";
					}
				}

				var varRUC = vectortxt1[0].Dato;
				var varTipo = vectortxt1[1].Dato;
				var varName2 = "";
				var varNumero = "";
				if (tamanio === 3) {
					varName2 = vectortxt1[2].Dato;
				} else if (tamanio === 4) {
					varName2 = vectortxt1[2].Dato + "-" + vectortxt1[3].Dato;
				} else {

				}

				var vartxt2 = "";
				var vectortxt2 = [];
				var llavetxt2 = {};
				for (var k = 0; k < varName2.length; k++) {
					if (varName2.substring(k, k + 1) !== ".") {
						vartxt2 = vartxt2 + varName2.substring(k, k + 1);
					}
					if (varName2.substring(k, k + 1) === "." || k === varName2.length - 1) {
						llavetxt2 = {};
						llavetxt2.Dato = vartxt2;
						vectortxt2.push(llavetxt2);
						vartxt2 = "";
					}
				}

				var varNumComprobante = vectortxt2[0].Dato;

				var varRespuesta = 0;
				if (vector.length !== 0) {
					for (var i = 0; i < vector.length; i++) {
						if (vector[i].clistTabDocuTipo === varTipo &&
							vector[i].clistTabDocuRUC === varRUC &&
							vector[i].clistTabDocuNumeroComprobante === varNumComprobante && //GM0411
							vector[i].clistTabDocuExension === varExtension) {
							varRespuesta = 1;
						}
					}

					if (varRespuesta === 0) { } else { }
				}

				return varRespuesta;
			} catch (err) {
				return 2;
			}
		},

		onPress_logout: function () { window.location.replace('./logout'); },

	});

});