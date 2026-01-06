sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageBox",
	"sap/m/MessageToast",
	"sap/m/Dialog",
	"sap/ui/core/BusyIndicator",
	"sap/ui/core/Fragment",
	"sap/ui/table/Table",
	"sap/ui/table/Column"
], function (Controller, JSONModel, MessageBox, MessageToast, BusyIndicator, Fragment, Table, Column,Dialog) {
	"use strict";

	return Controller.extend("nsntpp.uisapui5ntppqas.controller.Vista_Registro_Factura", {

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
		// MAURO 20211014
		varTableT_DETRACCION: "",
		varTableT_SERV_DETRACCION: "",
		varTableT_MAT_DETRACCION: "",
		// MAURO 20211014/

		_file: "",

		ordenCompraGlobal: null,
		posFacturaGlobal: null,
		detalleFacturaGlobal: [],
		detallePosFacturaGlobal: [],
		detalleAdjuntoGlobal: [],
		fileGlobal: null,
		IGVGloba: null,
		varGlobalContDocu: 0,
		varContValidar: 0,
		varRucDeLaEmpresa: "",
		varTotalInsert: 0,
		varTotalInsertEje: 0,
		varTotalInsertEjeError: 0,
		varTotalInsertEjeErrorVal: false,
		varEstadoSunat1: null,
		varVariableAsignacionTolerancia: 0,
		token: "",

		metFadeBoxIni: function () {
			this.byId("idHTMLContent").setContent("<div id='splash-screen'><div class='splash-screen-text'>Cargando..</div><div class='splash-screen-circle-outer'></div><div class='splash-screen-circle-inner'></div></div>");
		},

		metFadeBoxFin: function () {
			$("#splash-screen").remove();
		},

		onAfterRendering: function () {
			var oModel = this.getView().getModel("myParam");
			this.token = oModel.getProperty("/token");
			console.log("this.token");
			console.log(this.token);
		},

		metObtenerTipoDeCambio: function () { //20220520

			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);

			var fechaUsu = new Date();
			var dia = fechaUsu.getDate();
			var mes = fechaUsu.getMonth() + 1;
			var anio = fechaUsu.getFullYear();
			dia = dia.toString();
			mes = mes.toString();
			anio = anio.toString();

			if (dia.length === 1) {
				dia = "0" + dia;
			}
			if (mes.length === 1) {
				mes = "0" + mes;
			}

			var oI_BUKRS = "1000";
			//var oI_FECHA = "19102020";
			dia = dia.toString();
			mes = mes.toString();
			anio = anio.toString();
			var oI_FECHA = dia + mes + anio;
			console.log(oI_FECHA);
			var oI_MONEDA = "USD";

			$.ajax({
				type: "GET",
				url: "/s4h_tc/" + oI_BUKRS + "/" + oI_FECHA + "/" + oI_MONEDA,
				success: function (response) {
					console.log(response);
					try {
						var oModelJSON = response.ITAB[0];
						console.log(oModelJSON);

						oModel.setProperty("/oGlobalTipoDeCambio", oModelJSON.TIPO_CAMBIO);
						console.log(oModel.getProperty("/oGlobalTipoDeCambio"));
					} catch (err) {
						console.log(err);
					}
				}.bind(this),
				error: function (oError) {
					console.log(oError);
					oModel.setProperty("/oGlobalTipoDeCambio", 3.74);
					console.log(oModel.getProperty("/oGlobalTipoDeCambio"));
				}.bind(this)
			});
		},

		convertirXmlEnObjeto: function (xml) {

			var objeto = {};
			var esRaiz = false;

			//  Objeto "raiz"
			if (xml.nodeType == 1) { // Objeto 
				// Se recuperan sus atributos
				if (xml.attributes.length > 0) {
					for (var j = 0; j < xml.attributes.length; j++) {
						var atributo = xml.attributes.item(j);
						objeto[atributo.nodeName] = atributo.nodeValue;
					}
				}
			} else if (xml.nodeType == 3) { // Texto
				objeto = xml.nodeValue;
			} else if (xml.nodeType == 9) { // Elemento raiz
				esRaiz = true;
			}

			// Atributos del objeto (objetos hijos)
			if (xml.hasChildNodes()) {
				for (var i = 0; i < xml.childNodes.length; i++) {
					var item = xml.childNodes.item(i);
					var nombreNodo = item.nodeName;

					// Si objeto no tiene un atributo con el nombre nombreNodo se anade, si ya lo tiene (es un array) se anade
					// a la lista del objeto con nombre nombreNodo
					if (typeof (objeto[nombreNodo]) == "undefined") {
						// Si el elemento es un CDATA se copia el contenido en el elemento y no se crea un
						// hijo para almacenar el texto
						if (nombreNodo == "#cdata-section") {
							objeto = item.nodeValue;
						} else if (nombreNodo == "#text") { // Si el elemento es un texto no se crea el objeto #text
							if (item.childNodes.length < 1) {
								objeto = item.nodeValue;
							} else {
								objeto[nombreNodo] = this.convertirXmlEnObjeto(item);
							}
						} else {
							if (esRaiz) {
								objeto = this.convertirXmlEnObjeto(item);
							} else {
								objeto[nombreNodo] = this.convertirXmlEnObjeto(item);
							}
						}
					} else {
						// Si el atributo no es una lista se convierte el atributo en un array y se anade el
						// valor a dicho array
						if (typeof (objeto[nombreNodo].push) == "undefined") {
							var valorAtributo = objeto[nombreNodo];
							objeto[nombreNodo] = new Array();
							objeto[nombreNodo].push(valorAtributo);
						}

						objeto[nombreNodo].push(this.convertirXmlEnObjeto(item));
					}
				}
			}
			return objeto;
		},

		onInit: function () {
			var oThis = this;
			oThis.getRouter().getRoute("Vista_Registro_Factura").attachMatched(this._onRouteMatched, this);
			//this.getView().byId("idTableItemDetalleFac").setSelectionMode("Single");
			//this.getView().byId("idTableItemDetalleFac").setSelectionBehavior("RowOnly");
			//this.getView().addStyleClass("sapUiSizeCompact");
			//this.getView().byId("quickViewCard").addStyleClass("miCarta");
			//this.getView().byId("SplitAppDemo1").addStyleClass("miSplit");
			//this.getView().byId("idNav").addStyleClass("miIconoBlanco");
			this.getView().byId("idMenuBar").removeStyleClass("bg_fondoSinImg");
			this.getView().byId("idMenuBar").addStyleClass("bg_fondoConImg");

			// Proceso Metodo Out-Time
			// Guardamos el contexto en la variable that, ya que dentro de la función anónima no podríamos utilizar el this refiriéndonos a el contexto de la app.
			/*var that = this;
			setInterval(
				function () {
					// Aquí pondemos el trozo de código o a la función que queremos llamar.
					that.refreshData();
				},
				// Seteamos el tiempo en milisegundos
				10000
			);*/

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

		_onRouteMatched: function () {
			console.log("_onRouteMatched")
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

			this.getView().byId("idValidacionFacySunat1").setText("Estado del comprobante a la fecha de la consulta : SIN ASIGNAR.");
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

			// Iniciar Cabecera de la factura XML
			oModel.setProperty("/listDocAdjuntarFac", []); //gm26102021
			oModel.setProperty("/listItemFacturas", []); //gm26102021
			oModel.setProperty("/listItemFacturasxeliminar", []); //gm03112021
			oModel.setProperty("/listItemFacturaPosicion", []); //gm26102021		
			oModel.setProperty("/listItemFacturaPosicionxeliminar", []); //gm03112021		

			// Borrar seleccion checks de las tablas
			this.getView().byId("idXML").setValue("");
			this.getView().byId("idFacturar").setEnabled(false);
			this.getView().byId("idAnadirDocSus").setEnabled(false);
			this.getView().byId("idAsignar").setEnabled(false);
			this.getView().byId("idValidacionFacAsig").setText("Sin items a asignar");
			this.getView().byId("idValidacionFacAsig").setType("Information");
			this.getView().byId("idValidacionDoc").setText("Sin Documentos Sustentos a asignar");
			this.getView().byId("idValidacionDoc").setType("Information");
			this.getView().byId("idValidacionDeta").setText("Sin detracción a validar"); // MAURO 20211014
			this.getView().byId("idValidacionDeta").setType("Information"); // MAURO 20211014
			this.getView().byId("idErrores").setVisible(false);



			var comboTipo = this.getView().byId("idComboTipo");
			comboTipo.getBinding("items").refresh(true);
			var firstItem = comboTipo.getItems()[0];
			comboTipo.setSelectedItem(firstItem, true);
			this.getView().byId("idComboTipo").setValueState("None");

			this.varContValidar = 0;

			this.byId("idCodigoDetra2").setSelectedKey("NA");

			var model = this.getView().getModel("myParam");
			model.setProperty("/listTablaDocumentos", []);


			//aqui inicializa tabla detalle
			var arr_obj_inicial_detalle_factura = [];
			for (var i = 0; i < 8; i++) {
				console.log(i);
				var obj = {};
				arr_obj_inicial_detalle_factura.push(obj);
			}
			oModel.setProperty("/listItemDetalleFactura", arr_obj_inicial_detalle_factura);


			this.oBDURl = oModel.getProperty("/listurlBD/bdClientes");
			this.oBDURl2 = oModel.getProperty("/listurlBD/bdClientes2");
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
			// MAURO 20211014
			this.varTableT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_DETRACCION");
			this.varTableT_SERV_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_SERV_DETRACCION");
			this.varTableT_MAT_DETRACCION = oModel.getProperty("/listTablasOData/clistTablasODataT_MAT_DETRACCION");
			// MAURO 20211014
			this.varTableURL4 = oModel.getProperty("/listTablasOData/clistTablasODataURL4"); //20220804
			this.varTableT_FAC_DET_INSERT = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_DET_INSERT"); //20220804
			this.varTableT_FAC_POS_INSERT = oModel.getProperty("/listTablasOData/clistTablasODataT_FAC_POS_INSERT"); //20220804
			this.varTableT_OC_DET_UPDATE = oModel.getProperty("/listTablasOData/clistTablasODataT_OC_DET_UPDATE"); //20220804

			this.metObtenerTipoDeCambio();
			// MAURO 20211014
			this.met_detracciones();
			// MAURO 20211014

			var oDataDetracciones = oModel.getProperty("/tblDetraccion");
			console.log(oDataDetracciones);

			this.varContValidar = 0;

			this.byId("idCodigoDetra2").setSelectedKey("NA");

			this.getView().byId("idLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
			this.getView().byId("idValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
			this.getView().byId("idUdpLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999

			// PARAMETRO SOLO PARA ADMIN
			let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
			let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

			$.ajax({ //MM-AJUSTES-20250603
				type: "GET",
				cache: false,
				url: "/cpdb2/getIng.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&EST=" + o_param_tipo_de_usuario,
				success: function (response) {
					const data = JSON.parse(response).T_ING_DET;
					console.log(data);

					let o_vector = [];
					let o_llave = {};
					data.forEach(reg => {
						o_llave = {};
						o_llave.ALMACEN = reg.ALM_MAT;
						o_llave.CENTROS = "";
						o_llave.CENTROV = "";
						o_llave.COMPRADORS = "";
						o_llave.COMPRADORV = "";
						o_llave.DE_ANO = reg.DOC_ING_ANO;
						o_llave.DE_CANTIDAD = reg.CANT_ITEM;
						o_llave.DE_CANTIDAD_A_FACTURAR = reg.CANT_ITEM_PEND;
						o_llave.DE_COD_EMPRESA = "";
						o_llave.DE_CONDICION = "";
						o_llave.DE_DESCRIPCION = reg.DESC_ITEM;
						o_llave.DE_DIRECCION = "";
						o_llave.DE_DOC_MATERIAL = "";
						o_llave.DE_ESTADO = "";
						o_llave.DE_FACTURA = "";
						o_llave.DE_FEC_ACEPTACION = "";
						o_llave.DE_FEC_CONTABILIZACION = "";
						o_llave.DE_FEC_REGISTRO = reg.FEC_ING;
						o_llave.DE_FLAC = reg.EST_ING;
						o_llave.DE_GUIA_REMISION = reg.REF_ING;
						o_llave.DE_HOJA_ENTRADA = "";
						o_llave.DE_IGV = "";
						o_llave.DE_LIBERADO = "";
						o_llave.DE_MONEDA = reg.MON_ITEM;
						o_llave.DE_NUMERO_ORDEN = reg.OC_ING;
						o_llave.DE_NUM_ACEPTACION = "";
						o_llave.DE_NUM_ARTICULO = "";
						o_llave.DE_NUM_DOC_SAP = "";
						o_llave.DE_NUM_FACTURA = "";
						o_llave.DE_NUM_MATERIAL = "";
						o_llave.DE_NUM_SERVICIO = "";
						o_llave.DE_PEDIDO = "";
						o_llave.DE_POSICION = reg.OC_ING_POS;
						o_llave.DE_POS_DOC_MATERIAL = reg.POS_ING;
						o_llave.DE_PRECIO = "";
						o_llave.DE_SITUACION1 = "";
						o_llave.DE_SITUACION2 = "";
						o_llave.DE_SUBTOTAL = "";
						o_llave.DE_TIPO = reg.TIPO_DOC_ING;
						o_llave.DE_TOTAL = reg.IMP_ITEM;
						o_llave.DE_UND_MEDIDA = reg.UN_ITEM;
						o_llave.DOC_PROVEEDOR = "";
						o_llave.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD);
						o_llave.LOTE = reg.LOTE_MAT;
						o_llave.NON_CENTRO = "";
						o_llave.NOTA_RECEPCION = "";
						o_llave.NROSOLICITU = "";
						o_llave.NRO_CONTRATO = "";
						o_llave.RECEPTOR = "";
						o_llave.REFERENCIA = "";
						o_llave.SOLICITUDS = "";
						o_llave.UBICACION = "";
						o_llave.USUARIO = "";
						o_llave.US_RUC = reg.NIF_EMP_USR;
						o_llave.COD_ITEM = reg.COD_ITEM;
						o_llave.DESC_UN_ITEM = reg.DESC_UN_ITEM;
						o_llave.POS_REQ_OC = reg.POS_REQ_OC;
						o_llave.REF_ING = reg.REF_ING;
						o_llave.REQ_OC = reg.REQ_OC;
						o_llave.UN_ITEM_PEND = reg.UN_ITEM_PEND;
						o_llave.DOC_ING = reg.DOC_ING;
						o_llave.HES_ING = reg.HES_ING; //MM-AJUSTES-20250917
						o_llave.selectItem = false;
						o_vector.push(o_llave);
					});
					console.log(o_vector);
					oModel.setProperty("/listaValesIngreso", o_vector);
					this.getView().setBusy(false);

				}.bind(this),
				error: function (oError) {
					this.getView().setBusy(false);
					oModel.setProperty("/listaValesIngreso", []);
					MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (001)");
				}.bind(this)
			});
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

		convertirDecimal: function (valor) {

			var oNumberFormat = sap.ui.core.format.NumberFormat.getFloatInstance({
				maxFractionDigits: 2,
				groupingEnabled: true,
				groupingSeparator: ".",
				decimalSeparator: ","
			});

			return oNumberFormat.format(valor);
		},

		refreshData: function (refreshParameters) {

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

					}.bind(this)
				}),
				afterClose: function () {
					dialog.destroy();
				}
			});

			dialog.open();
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
						}.bind(this),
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

									}.bind(this)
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
					}.bind(this)
				}),
				afterClose: function () {
					oDialog.destroy();
				}
			});
			oDialog.open();
		},
		formatText: function (sValue) {
			////debugger;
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


		//Begin I@MM-01/03/2022-Ticket-2022-581
		funObtenerIndIndicador: function (varMaterial) {

			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();

			var oRespuesta = "";
			var oMaterial = varMaterial;

			var oDataIndiAdmi = "";
			if (comboKey === "M") {
				var oDataIndiAdmi = oModel.getProperty("/listMatDetraccion");
				for (var i = 0; i < oDataIndiAdmi.length; i++) {
					if (oDataIndiAdmi[i].DE_NUM_MATERIAL === oMaterial) {
						oRespuesta = oDataIndiAdmi[i].NUMTP;
					}
				}
			} else if (comboKey === "S") {
				var oDataIndiAdmi = oModel.getProperty("/listServDetraccion");
				for (var i = 0; i < oDataIndiAdmi.length; i++) {
					if (oDataIndiAdmi[i].DE_NUM_SERVICIO === oMaterial) {
						oRespuesta = oDataIndiAdmi[i].NUMTP;
					}
				}
			}

			console.log(oRespuesta);
			return oRespuesta;
		},

		funObtenerIndPorcentage: function (varMaterial) {

			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();

			var oRespuesta = "";
			var oMaterial = varMaterial;

			var oDataIndiComp = oModel.getProperty("/codigoDetr");

			var oDataIndiAdmi = "";
			if (comboKey === "M") {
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
			} else if (comboKey === "S") {
				var oDataIndiAdmi = oModel.getProperty("/listServDetraccion");

				var oOcion1 = 0;
				var oIndicador = "";
				for (var i = 0; i < oDataIndiAdmi.length; i++) {
					if (oDataIndiAdmi[i].DE_NUM_SERVICIO === oMaterial) {
						oOcion1 = 1;
						oIndicador = oDataIndiAdmi[i].NUMTP;
					}
				}
				console.log(oIndicador);
			}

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

		funObtenerIndMonto: function (varMaterial) {

			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();

			var oRespuesta = "";
			var oMaterial = varMaterial;

			var oDataIndiComp = oModel.getProperty("/codigoDetr");

			var oDataIndiAdmi = "";
			if (comboKey === "M") {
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
			} else if (comboKey === "S") {
				var oDataIndiAdmi = oModel.getProperty("/listServDetraccion");

				var oOcion1 = 0;
				var oIndicador = "";
				for (var i = 0; i < oDataIndiAdmi.length; i++) {
					if (oDataIndiAdmi[i].DE_NUM_SERVICIO === oMaterial) {
						oOcion1 = 1;
						oIndicador = oDataIndiAdmi[i].NUMTP;
					}
				}
				console.log(oIndicador);
			}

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
		//End I@MM-01/03/2022-Ticket-2022-581

		funObtenerMonto: function (oCodDetr) { //20220511

			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var listCodigoDetr = oModel.getProperty("/codigoDetr");
			var oRespuesta = "";

			for (var i = 0; i < listCodigoDetr.length; i++) {
				if (oCodDetr === listCodigoDetr[i].codigo) {
					oRespuesta = listCodigoDetr[i].monto
				}
			}

			return oRespuesta;
		},

		btnBuscarItem2: function (oEvent) {
			// Llamar modelo
			console.log("btnBuscarItem2");
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");
			var myParam = this.getView().getModel("myParam");
			var usuarioLogin = oModel.getProperty("/usuarioLogin");
			var usuarioRuc = oModel.getProperty("/usuarioRuc");
			// Obtener los datos del Item selecconados
			var oItem = oEvent.getSource();
			var cabecera = myParam.getProperty("/listItemCabeceraFactura");
			var oContext = oItem.getBindingContext("myParam");
			var listItemDetalleFactura = oModel.getProperty("/listItemDetalleFactura");
			// Obtener el ID principal de lo seleccionado
			//var valObject = oContext.getPath();
			var valObject = "/listItemDetalleFactura/0";
			this.posFacturaGlobal = valObject;
			var pathFacturaItem = valObject;
			var vector = [];
			var llaveSeleccionada = {};
			llaveSeleccionada.POS = oModel.getProperty(valObject + "/clistItemDetalleFacturaPosicion");
			llaveSeleccionada.COD = oModel.getProperty(valObject + "/clistItemDetalleFacturaCodigo");
			llaveSeleccionada.MATERIAL = oModel.getProperty(valObject + "/clistItemDetalleFacturaDescripcion");
			var netoxItem = parseFloat(oModel.getProperty(valObject + "/clistItemDetalleFacturaValorVenxItem")).toFixed(2);
			llaveSeleccionada.NETO = netoxItem;
			llaveSeleccionada.MONEDA = cabecera[8].value.trim();
			llaveSeleccionada.ORDEN_COMPRA = oModel.getProperty(valObject + "/clistItemsOrdenCompra");
			llaveSeleccionada.TOTALFACTURA = this.getView().byId("idImporteTotalIGV").getValue();
			llaveSeleccionada.TOTALITEMSFACTURA = oModel.getProperty("/listItemDetalleFactura").length;

			llaveSeleccionada.TOTAL = oModel.getProperty(valObject + "/clistItemDetalleFacturaTotal");
			var listaValesIngreso = oModel.getProperty("/listaValesIngreso");
			oModel.setProperty("/listTotalValesIngreso", listaValesIngreso);
			var listaValesIngresoSalvado = listaValesIngreso;
			var total = 0;
			var selectedItem = this.getView().byId("idComboTipo").getSelectedItem();
			var llaveTipo = selectedItem.getKey();
			var vectorEliminar = [];
			var realizar = true;
			var varVisibleCampoHes = "";
			var varVisibleCampoHesTamano = "";
			if (llaveTipo === "M") {
				varVisibleCampoHes = false;
				varVisibleCampoHesTamano = "0%";
			} else if (llaveTipo === "S") {
				varVisibleCampoHes = true;
				varVisibleCampoHesTamano = "20%";
			}

			var varVisibleCampoSuministro = "";
			var varVisibleCampoSuministroTamano = "";
			if (llaveTipo === "S") {
				varVisibleCampoSuministro = false;
				varVisibleCampoSuministroTamano = "0%";
			} else if (llaveTipo === "M") {
				varVisibleCampoSuministro = true;
				varVisibleCampoSuministroTamano = "20%";
			}
			for (var k = 0; k < listaValesIngreso.length; k++) {
				realizar = true;
				for (var l = 0; l < listItemDetalleFactura.length; l++) {

					if (listItemDetalleFactura[l].clistItemDetalleFacturaPosicion !== llaveSeleccionada.POS) {
						for (var m = 0; m < listItemDetalleFactura[l].clistItemsOrdenCompra.length; m++) {
							var ordenCompraSelect = listItemDetalleFactura[l].clistItemsOrdenCompra[m];
							if (listaValesIngreso[k].DE_POSICION === ordenCompraSelect.DE_POSICION &&
								listaValesIngreso[k].DE_NUMERO_ORDEN === ordenCompraSelect.DE_NUMERO_ORDEN &&
								listaValesIngreso[k].DE_POS_DOC_MATERIAL === ordenCompraSelect.DE_POS_DOC_MATERIAL) {
								if (llaveTipo === "M") {
									if (listaValesIngreso[k].DE_DOC_MATERIAL === ordenCompraSelect.DE_DOC_MATERIAL) {
										realizar = false;
									}
								} else {
									if (listaValesIngreso[k].DE_HOJA_ENTRADA === ordenCompraSelect.DE_HOJA_ENTRADA) {
										realizar = false;
									}
								}
							}
						}
					}

				}
				if (realizar) {
					if (listaValesIngreso[k].DE_FLAC !== "x" && listaValesIngreso[k].DE_FLAC !== "X") { //AJUSTES-2025-09-29
						vectorEliminar.push(listaValesIngreso[k]);
					}
				}
			}

			listaValesIngreso = vectorEliminar;

			for (var j = 0; j < listaValesIngreso.length; j++) {
				listaValesIngreso[j].selectItem = false;
			}
			for (var i = 0; i < llaveSeleccionada.ORDEN_COMPRA.length; i++) {
				total += parseFloat(llaveSeleccionada.ORDEN_COMPRA[i].DE_TOTAL.toString().replace(',', ''));
				for (var j = 0; j < listaValesIngreso.length; j++) {
					if (listaValesIngreso[j].DE_POSICION === llaveSeleccionada.ORDEN_COMPRA[i].DE_POSICION &&
						listaValesIngreso[j].DE_NUMERO_ORDEN === llaveSeleccionada.ORDEN_COMPRA[i].DE_NUMERO_ORDEN &&
						listaValesIngreso[j].DE_POS_DOC_MATERIAL === llaveSeleccionada.ORDEN_COMPRA[i].DE_POS_DOC_MATERIAL) {
						if (llaveTipo === "M") {
							if (listaValesIngreso[j].DE_DOC_MATERIAL === llaveSeleccionada.ORDEN_COMPRA[i].DE_DOC_MATERIAL) {
								listaValesIngreso[j].selectItem = true;
							}
						} else {
							if (listaValesIngreso[j].DE_HOJA_ENTRADA === llaveSeleccionada.ORDEN_COMPRA[i].DE_HOJA_ENTRADA) {
								listaValesIngreso[j].selectItem = true;
							}
						}

					}
				}
			}
			total = total.toFixed(2);
			vector.push(llaveSeleccionada);
			oModel.setProperty("/listaValesIngreso", listaValesIngreso);
			console.log(vector);
			console.log(listaValesIngreso);
			myParam.setProperty("/facturaSeleccionada", vector);

			var oTable = new sap.ui.table.Table({
				visibleRowCount: 1,
				alternateRowColors: true,
				selectionMode: "None",
				width: "23.5rem",
				rows: "{/facturaSeleccionada}"
			});
			oTable.addColumn(new sap.ui.table.Column({
				width: "10rem", hAlign: "Center",
				label: new sap.m.Text({ text: "Total de Posiciones" }),
				template: new sap.m.Text({ text: "{TOTALITEMSFACTURA}" })
			}));
			oTable.addColumn(new sap.ui.table.Column({
				width: "8rem", hAlign: "Center",
				label: new sap.m.Text({ text: "Valor sin IGV" }),
				template: new sap.m.Text({ text: "{TOTALFACTURA}" })
			}));
			oTable.addColumn(new sap.ui.table.Column({
				width: "5rem", hAlign: "Center",
				label: new sap.m.Text({ text: "Moneda" }),
				template: new sap.m.Text({ text: "{MONEDA}" })
			}));
			oTable.setModel(myParam);


			//Begin I@MM-01/03/2022-Ticket-2022-581

			var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();
			console.log(comboKey);

			var oModelListaValesIngreso = oModel.getProperty("/listaValesIngreso");
			var oVector_Ind = []
			var oLlave_Ind = {};
			if (comboKey === "M") {
				for (var i = 0; i < oModelListaValesIngreso.length; i++) {
					oLlave_Ind = {};
					oLlave_Ind = oModelListaValesIngreso[i];
					oLlave_Ind.IND_INDICADOR = this.funObtenerIndIndicador(parseInt(oModelListaValesIngreso[i].DE_NUM_MATERIAL, 10).toString());
					oLlave_Ind.IND_PORCENTAJE = this.funObtenerIndPorcentage(parseInt(oModelListaValesIngreso[i].DE_NUM_MATERIAL, 10).toString());
					oLlave_Ind.IND_MONTO = this.funObtenerIndMonto(parseInt(oModelListaValesIngreso[i].DE_NUM_MATERIAL, 10).toString());
					oVector_Ind.push(oLlave_Ind);
				}
			} else if (comboKey === "S") {
				for (var i = 0; i < oModelListaValesIngreso.length; i++) {
					oLlave_Ind = {};
					oLlave_Ind = oModelListaValesIngreso[i];
					oLlave_Ind.IND_INDICADOR = this.funObtenerIndIndicador(parseInt(oModelListaValesIngreso[i].DE_NUM_SERVICIO, 10).toString());
					oLlave_Ind.IND_PORCENTAJE = this.funObtenerIndPorcentage(parseInt(oModelListaValesIngreso[i].DE_NUM_SERVICIO, 10).toString());
					oLlave_Ind.IND_MONTO = this.funObtenerIndMonto(parseInt(oModelListaValesIngreso[i].DE_NUM_SERVICIO, 10).toString());
					oVector_Ind.push(oLlave_Ind);
				}
			}
			oModel.setProperty("/listaValesIngreso", oVector_Ind);
			//End I@MM-01/03/2022-Ticket-2022-581

			var oTableItem = new sap.ui.table.Table("idTableListaTotal", {
				visibleRowCount: 5,
				alternateRowColors: true,
				selectionMode: "None",
				width: "95rem",
				rows: "{/listaValesIngreso}",
				noData: [
					new sap.m.Text({
						text: "Sin documentos de ingreso encontrados."
					})
				]
			});
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "3.5rem", hAlign: "Center",
				label: new sap.m.Text({ text: "" }),
				template: new sap.m.CheckBox({
					selected: "{selectItem}",
					valueState: "Warning",
					select: function (evt) {
						var objeto = evt.getSource().getBindingContext().getObject();
						var monedaFactura = cabecera[8].value.trim();

						/////////////////////////20201113///////////////////////////

						var oThis = this;
						var oModel = oThis.getView().getModel("myParam");
						var listaValesIngresoConsig = oModel.getProperty("/listaValesIngreso");
						var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();

						var varDocMaterialHes = "";
						if (comboKey === "M") {
							varDocMaterialHes = objeto.DE_DOC_MATERIAL;
						} else if (comboKey === "S") {
							varDocMaterialHes = objeto.DE_HOJA_ENTRADA;
						}
						var context44444 = evt.getSource().getBindingContext().getObject();
						var vEliLaborID = evt.getSource().getBindingContext().getPath().substring(19, evt.getSource().getBindingContext().getPath()
							.length);
						var varMonedaOCAnt = oModel.getProperty("/listItemCabeceraFactura/8/value");
						var list = sap.ui.getCore().byId("idTableListaTotal");
						var binding = list.getBinding("rows");
						var varTam2 = binding.aIndices.length;

						var varConteoSelectTrue = 0;
						var vectorOC = [];
						var llaveOC = {};
						for (var k = 0; k < varTam2; k++) {
							if (listaValesIngresoConsig[binding.aIndices[k]].selectItem) {
								varConteoSelectTrue++;
								llaveOC = {};
								llaveOC.OC = listaValesIngresoConsig[binding.aIndices[k]].DE_NUMERO_ORDEN;
								vectorOC.push(llaveOC);
							}
						}

						var varContadorDiferente = 0;
						for (var k1 = 0; k1 < vectorOC.length - 1; k1++) {
							var varOpcion1OC = vectorOC[k1].OC;
							var varOpcion2OC = vectorOC[k1 + 1].OC;
							if (varOpcion1OC !== varOpcion2OC) {
								varContadorDiferente++;
							}
						}

						/*if (varContadorDiferente === 0) {
							if (objeto.selectItem) {
								for (var i = 0; i < varTam2; i++) {
									if (i !== vEliLaborID) {
										if (comboKey === "M") {
											if (listaValesIngresoConsig[i].DE_DOC_MATERIAL === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
												varMonedaOCAnt) {
												if (listaValesIngresoConsig[i].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												}
											}
										} else if (comboKey === "S") {
											if (listaValesIngresoConsig[i].DE_HOJA_ENTRADA === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
												varMonedaOCAnt) {
												if (listaValesIngresoConsig[i].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												}
											}
										}
									}
								}
							} else {
								for (var i = 0; i < varTam2; i++) {
									if (i !== vEliLaborID) {
										if (comboKey === "M") {
											if (listaValesIngresoConsig[i].DE_DOC_MATERIAL === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
												varMonedaOCAnt) {
												if (listaValesIngresoConsig[i].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												}
											}
										} else if (comboKey === "S") {
											if (listaValesIngresoConsig[i].DE_HOJA_ENTRADA === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
												varMonedaOCAnt) {
												if (listaValesIngresoConsig[i].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												}
											}
										}
									}
								}
							}
						} else {
							evt.getSource().setSelected(false);
							sap.m.MessageToast.show("Solo se puede registrar importes con la misma orden de compra");
						}*/

						if (varContadorDiferente === 0) {
							if (objeto.selectItem) {
								for (var i = 0; i < varTam2; i++) {
									//if (i !== vEliLaborID) {
									if (binding.aIndices[i] !== vEliLaborID) {
										if (comboKey === "M") {
											//if (listaValesIngresoConsig[i].DE_DOC_MATERIAL === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
											if (listaValesIngresoConsig[binding.aIndices[i]].DE_DOC_MATERIAL === varDocMaterialHes
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_MONEDA === varMonedaOCAnt
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_NUMERO_ORDEN === objeto.DE_NUMERO_ORDEN
												&& listaValesIngresoConsig[binding.aIndices[i]].DOC_ING === objeto.DOC_ING) { //MM-AJUSTES-20250603
												//if (listaValesIngresoConsig[i].selectItem) {
												if (listaValesIngresoConsig[binding.aIndices[i]].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												}
											}
										} else if (comboKey === "S") {
											//if (listaValesIngresoConsig[i].DE_HOJA_ENTRADA === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
											if (listaValesIngresoConsig[binding.aIndices[i]].DE_HOJA_ENTRADA === varDocMaterialHes
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_MONEDA === varMonedaOCAnt
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_NUMERO_ORDEN === objeto.DE_NUMERO_ORDEN
												&& listaValesIngresoConsig[binding.aIndices[i]].HES_ING === objeto.HES_ING) { //MM-AJUSTES-20250603
												//if (listaValesIngresoConsig[i].selectItem) {
												if (listaValesIngresoConsig[binding.aIndices[i]].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = true;
												}
											}
										}
									}
								}
							} else {
								for (var i = 0; i < varTam2; i++) {
									//if (i !== vEliLaborID) {
									if (binding.aIndices[i] !== vEliLaborID) {
										if (comboKey === "M") {
											//if (listaValesIngresoConsig[i].DE_DOC_MATERIAL === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
											if (listaValesIngresoConsig[binding.aIndices[i]].DE_DOC_MATERIAL === varDocMaterialHes
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_MONEDA === varMonedaOCAnt
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_NUMERO_ORDEN === objeto.DE_NUMERO_ORDEN
												&& listaValesIngresoConsig[binding.aIndices[i]].DOC_ING === objeto.DOC_ING) { //MM-AJUSTES-20250603
												//if (listaValesIngresoConsig[i].selectItem) {
												if (listaValesIngresoConsig[binding.aIndices[i]].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												}
											}
										} else if (comboKey === "S") {
											//if (listaValesIngresoConsig[i].DE_HOJA_ENTRADA === varDocMaterialHes && listaValesIngresoConsig[i].DE_MONEDA ===
											if (listaValesIngresoConsig[binding.aIndices[i]].DE_HOJA_ENTRADA === varDocMaterialHes
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_MONEDA === varMonedaOCAnt
												&& listaValesIngresoConsig[binding.aIndices[i]].DE_NUMERO_ORDEN === objeto.DE_NUMERO_ORDEN
												&& listaValesIngresoConsig[binding.aIndices[i]].HES_ING === objeto.HES_ING) { //MM-AJUSTES-20250603
												//if (listaValesIngresoConsig[i].selectItem) {
												if (listaValesIngresoConsig[binding.aIndices[i]].selectItem) {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												} else {
													listaValesIngresoConsig[binding.aIndices[i]].selectItem = false;
												}
											}
										}
									}
								}
							}
						} else {
							evt.getSource().setSelected(false);
							sap.m.MessageToast.show("Solo se puede registrar importes con la misma orden de compra");
						}

						////////////////////////////////////////////////////

						if (objeto.DE_MONEDA === monedaFactura) {
							var posicion = objeto.DE_POSICION;
							var ordenCompra = objeto.DE_NUMERO_ORDEN;
							var listaValesIngreso = oModel.getProperty("/listaValesIngreso");
							var vectorVerificacion = [];
							var realizar = true;
							var motivo = "";
							for (var v = 0; v < listaValesIngreso.length; v++) {
								if (listaValesIngreso[v].selectItem) {
									//if (listaValesIngreso[v].DE_NUMERO_ORDEN === ordenCompra) {
									//if (listaValesIngreso[v].DE_POSICION === posicion) {
									var varMonedaOC = oModel.getProperty("/listItemCabeceraFactura/8/value");
									if (listaValesIngreso[v].DE_MONEDA === varMonedaOC) {
										vectorVerificacion.push(listaValesIngreso[v]);
									} else {
										realizar = false;
										motivo = "No se puede asignar una Posición con moneda distinta de la Factura.";
										v = listaValesIngreso.length;
									}
									/*} else {
										realizar = false;
										motivo = "No se puede asignar dos Posiciones distintas.";
										v = listaValesIngreso.length;
									}*/
									/*} else {
										realizar = false;
										motivo = "No se puede asignar dos Ordenes de compra distintas.";
										v = listaValesIngreso.length;
									}*/
								}

							}
							if (!realizar) {
								evt.getSource().setSelected(false);
								sap.m.MessageToast.show(motivo);
							} else {

								//ACTUALIZAR SUBTOTAL
								var totalVale = 0;
								for (var v = 0; v < listaValesIngreso.length; v++) {
									if (listaValesIngreso[v].selectItem) {
										totalVale += parseFloat(listaValesIngreso[v].DE_TOTAL.toString().replace(',', ''), 10);
									}
								}
								var subTotal = [];
								var llaveSub = {};
								llaveSub.total = totalVale.toFixed(2);
								subTotal.push(llaveSub);
								myParam.setProperty("/subTotal", subTotal);
							}
						} else {
							sap.m.MessageToast.show("Solo se puede asignar importes con la moneda de la factura : " + monedaFactura);
							evt.getSource().setSelected(false);
						}
						// netoxItem						
					}.bind(this)
				})
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Center",
				label: new sap.m.Text({ text: "Fecha Ingreso" }),
				template: new sap.m.Text({ text: "{DE_FEC_REGISTRO}" }) //MM-AJUSTES-20250917
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "8rem", hAlign: "Center",
				label: new sap.m.Text({ text: "Guía Remisión" }),
				template: new sap.m.Text({ text: "{DE_GUIA_REMISION}" })
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "6rem", hAlign: "Center",
				label: new sap.m.Text({ text: "O.C." }),
				template: new sap.m.Text({ text: "{DE_NUMERO_ORDEN}" })
			}));
			oTableItem.addColumn(new sap.ui.table.Column("idCampoHes", {
				width: "5rem", hAlign: "Center",
				label: new sap.m.Text({ text: "Posición" }),
				template: new sap.m.Text({ text: "{DE_POSICION}" })
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Center",
				visible: varVisibleCampoHes,
				label: new sap.m.Text({ text: "HES N°" }),
				template: new sap.m.Text({ text: "{HES_ING}" }) //MM-AJUSTES-20250917
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "8rem",
				hAlign: "Center",
				visible: varVisibleCampoHes,
				label: new sap.m.Text({
					text: "Cod. de Servicio"
				}),
				template: new sap.m.Text({}).bindProperty("text", {
					parts: [{
						path: 'DE_NUM_SERVICIO'
					}],
					formatter: function (valor) {
						if (valor !== "" && valor !== null && valor !== undefined) {
							//valor = parseFloat(valor, 10).toFixed(2);
							//valor = valor.toString();
							var opc = 1;
							var varResulTexto = "";

							varResulTexto = parseInt(valor).toString();

							return varResulTexto;
						} else {
							return "";
						}
					}.bind(this)
				})
			}));
			/*oTableItem.addColumn(new sap.ui.table.Column({
				width: "9rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Documento Ingreso"
				}),
				template: new sap.m.Text({}).bindProperty("text", {
					parts: [{
						path: 'DE_DOC_MATERIAL'
					}, {
						path: 'DE_HOJA_ENTRADA'
					}, {
						path: 'DE_TIPO'
					}],
					formatter: function (docMaterial, hojaServicio, tipo) {
						if (tipo === "M") {
							return docMaterial;
						} else {
							return hojaServicio;
						}
					}.bind(this)
				})

			}));*/
			/*oTableItem.addColumn(new sap.ui.table.Column({
				width: "10rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Pos. Doc. Material"
				}),
				template: new sap.m.Text({
					text: "{DE_POS_DOC_MATERIAL}"
				})
			}));*/
			oTableItem.addColumn(new sap.ui.table.Column({ //MM-AJUSTES-20250917
				width: "8rem", hAlign: "Center",
				visible: varVisibleCampoHes,
				label: new sap.m.Text({ text: "Cod. Material" }),
				template: new sap.m.Text({ text: "{COD_ITEM}" })
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "8rem",
				hAlign: "Center",
				visible: false, //MM-AJUSTES-20250917
				label: new sap.m.Text({
					text: "Cod. Material"
				}),
				template: new sap.m.Text({}).bindProperty("text", {
					parts: [{
						path: 'DE_NUM_MATERIAL'
					}],
					formatter: function (valor) {
						if (valor !== "" && valor !== null && valor !== undefined) {
							//valor = parseFloat(valor, 10).toFixed(2);
							//valor = valor.toString();
							var opc = 1;
							var varResulTexto = "";
							for (var i = 0; i < valor.length; i++) {
								if (opc !== 0) {
									if (valor.substring(i, i + 1) !== "0") {
										varResulTexto = varResulTexto + valor.substring(i, i + 1);
										opc = 0;
									}
								} else {
									varResulTexto = varResulTexto + valor.substring(i, i + 1);
								}
							}
							return varResulTexto;
						} else {
							return "";
						}
					}.bind(this)
				})
			}));
			//Begin I@MM-01/03/2022-Ticket-2022-581
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "7rem",
				hAlign: "Center",
				visible: true,
				label: new sap.m.Text({
					text: "Ind. Detracción"
				}),
				template: new sap.m.Text({
					text: "{IND_INDICADOR}"
				})
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "8rem",
				hAlign: "Center",
				visible: true,
				label: new sap.m.Text({
					text: "Porc. Detrac.", tooltip: "Porc. Detracción"
				}),
				template: new sap.m.Text({
					text: "{IND_PORCENTAJE}"
				})
			}));
			//End I@MM-01/03/2022-Ticket-2022-581
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "7rem",
				hAlign: "Center",
				visible: varVisibleCampoSuministro,
				label: new sap.m.Text({
					text: "Doc. Material"
				}),
				template: new sap.m.Text({
					text: "{DOC_ING}" //MM-AJUSTES-20250919
				})
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "14rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Material"
				}),
				template: new sap.m.Text({
					text: "{DE_DESCRIPCION}"
				})
			}));

			oTableItem.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Center",
				label: new sap.m.Text({ text: "Cantidad" }),
				template: new sap.m.ObjectNumber({ number: "{DE_CANTIDAD}" })
			}));
			oTableItem.addColumn(new sap.ui.table.Column({
				width: "7rem",
				hAlign: "Center",
				label: new sap.m.Text({
					text: "Importe"
				}),
				template: new sap.m.ObjectNumber({
					number: "{DE_TOTAL}",
					unit: "{DE_MONEDA}"
				})
			}));
			oTableItem.setModel(myParam);

			var oTableSubTotal = new sap.ui.table.Table({
				id: "idTableTotal",
				visibleRowCount: 1,
				alternateRowColors: true,
				selectionMode: "None",
				columnHeaderVisible: false,
				width: "95rem",
				rows: "{/subTotal}"
			});
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "3.5rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "8rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "6rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "5rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Left", visible: varVisibleCampoHes,
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "8rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "8rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));
			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "14rem", hAlign: "Left",
				template: new sap.m.Text({ text: "" })
			}));

			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "7rem", hAlign: "Left",
				template: new sap.m.Label({ text: "Total", design: "Bold" })
			}));

			oTableSubTotal.addColumn(new sap.ui.table.Column({
				width: "7rem",
				hAlign: "Left",
				template: new sap.m.ObjectStatus({
					text: "{total}",
					state: {
						path: "total",
						formatter: function (total) {
							var myParam = this.getView().getModel("myParam");
							//var valorNetoMas5 = parseFloat(netoxItem) + 1;
							var varProcentajeAsigancionTol = (parseFloat(myParam.getProperty("/facturaSeleccionada/0/TOTALFACTURA")) * parseFloat(
								this.varVariableAsignacionTolerancia.toString()));
							var valorNetoMas5 = parseFloat(myParam.getProperty("/facturaSeleccionada/0/TOTALFACTURA")) + varProcentajeAsigancionTol;
							valorNetoMas5 = valorNetoMas5.toFixed(2);
							//var valorNetoMenos5 = parseFloat(netoxItem) - 1;
							var valorNetoMenos5 = parseFloat(myParam.getProperty("/facturaSeleccionada/0/TOTALFACTURA")) - varProcentajeAsigancionTol;
							valorNetoMenos5 = valorNetoMenos5.toFixed(2);
							var totalValor = parseFloat(total);
							if (totalValor <= parseFloat(valorNetoMas5) && totalValor >= parseFloat(valorNetoMenos5)) {
								sap.m.MessageToast.show("El total seleccionado es válido con el valor sin IGV.");
								// sap.ui.getCore().byId("idButtonAceptar").setEnabled(true);
								return "Success";
							} else if (totalValor > parseFloat(valorNetoMas5)) {
								sap.m.MessageToast.show("El total seleccionado es superior al valor sin IGV.");
								// sap.ui.getCore().byId("idButtonAceptar").setEnabled(false);
								return "Error";
							} else {
								sap.m.MessageToast.show("El total seleccionado es inferior al valor sin IGV.");
								// sap.ui.getCore().byId("idButtonAceptar").setEnabled(false);
								return "Error";
							}
						}.bind(this)
					}

				})
			}));
			var subTotal = [];
			var llaveSub = {};
			llaveSub.total = total;
			subTotal.push(llaveSub);
			myParam.setProperty("/subTotal", subTotal);
			oTableSubTotal.setModel(myParam);

			var hbox = new sap.m.HBox({
				justifyContent: "Center",
				width: "100%"
			});
			hbox.addItem(oTable);
			var oDialogSelectItems = new sap.m.Dialog("idDialogSelectItems", {

				title: "Documentos de ingreso",
				icon: "sap-icon://activity-2",
				contentWidth: "auto",
				resizable: true,
				draggable: true,
				type: "Message",
				content: [
					hbox,
					new sap.m.Toolbar({
						width: "100%",
						height: "auto",
						content: [

							new sap.ui.layout.VerticalLayout({
								width: "20%",
								content: [
									new sap.m.CheckBox({
										selected: false,
										id: "idCheckFecVale",
										text: "Fecha Ingreso",
										valueState: "Warning"
									}),
									new sap.m.DatePicker("idFecVale", {
										valueStateText: "El campo fecha de vale no debe estar vacío.",
										valueFormat: "yyyy-MM-dd",
										displayFormat: "yyyy-MM-dd",
										dateValue: new Date(),
										width: "100%"
									})
								]
							}),
							new sap.ui.layout.VerticalLayout({
								width: "20%",
								content: [
									new sap.m.CheckBox({
										selected: false,
										id: "idCheckVale",
										text: "N° de Orden de Compra",
										valueState: "Warning"
									}),
									new sap.m.Input({
										maxLength: 10,
										id: "idNroVale",
										valueStateText: "El campo N° de Orden de Compra no debe estar vacío.",
										placeholder: "Ingrese N° de Orden de Compra (10)...",
										width: "100%"
									})
								]
							}),
							new sap.ui.layout.VerticalLayout({
								width: "20%",
								content: [
									new sap.m.CheckBox({
										selected: false,
										id: "idCheckGuia",
										text: "Guía de remisión",
										valueState: "Warning"
									}),
									new sap.m.Input({
										maxLength: 16,
										id: "idGuia",
										valueStateText: "El campo guía de remisión no debe estar vacío.",
										placeholder: "Ingrese guía de remisión (16)...",
										width: "100%"
									})
								]
							}),
							/*new sap.ui.layout.VerticalLayout({
								width: "20%",
								content: [
									new sap.m.CheckBox({
										selected: false,
										id: "idCheckCodMaterial",
										text: "Cod. de Material",
										valueState: "Warning"
									}),
									new sap.m.Input({
										maxLength: 16,
										id: "idCodMaterial",
										valueStateText: "El campo código de material no debe estar vacío.",
										placeholder: "Ingrese código de material (16)...",
										width: "100%"
									})
								]
							}),*/
							new sap.ui.layout.VerticalLayout({
								width: varVisibleCampoSuministroTamano,
								content: [
									new sap.m.CheckBox({
										selected: false,
										id: "idCheckDodMaterial",
										text: "Doc. Material",
										valueState: "Warning",
										visible: varVisibleCampoSuministro
									}),
									new sap.m.Input({
										maxLength: 16,
										id: "idDodMaterial",
										valueStateText: "El campo código de material no debe estar vacío.",
										placeholder: "Ingrese Documento de material...",
										visible: varVisibleCampoSuministro,
										width: "100%"
									})
								]
							}),
							new sap.ui.layout.VerticalLayout({
								width: varVisibleCampoHesTamano,
								content: [
									new sap.m.CheckBox({
										selected: false,
										id: "idCheckHess",
										text: "HES",
										valueState: "Warning",
										visible: varVisibleCampoHes
									}),
									new sap.m.Input({
										maxLength: 16,
										id: "idHess",
										valueStateText: "El campo código de material no debe estar vacío.",
										placeholder: "Ingrese HES...",
										visible: varVisibleCampoHes,
										width: "100%"
									})
								]
							}),
							new sap.ui.layout.VerticalLayout({
								width: "20%",
								content: [
									new sap.m.CheckBox({
										selected: false,
										id: "idCheckDesMaterial",
										text: "Material",
										valueState: "Warning"
									}),
									new sap.m.Input({
										maxLength: 16,
										id: "idDesMaterial",
										valueStateText: "El campo descripción de material no debe estar vacío.",
										placeholder: "Ingrese descripción de material (16)...",
										width: "100%"
									})
								]
							}),

							new sap.m.ToolbarSpacer({}),
							new sap.m.Button({
								type: "Transparent",
								tooltip: "Filtrar",
								text: "Filtrar",
								icon: "sap-icon://filter",
								visible: true,
								press: function () {
									var inputs = [];
									var canContinue = true;
									if (sap.ui.getCore().byId("idCheckFecVale").getSelected()) {
										inputs.push(sap.ui.getCore().byId("idFecVale"));
									}
									if (sap.ui.getCore().byId("idCheckVale").getSelected()) {
										inputs.push(sap.ui.getCore().byId("idNroVale"));
									}
									if (sap.ui.getCore().byId("idCheckGuia").getSelected()) {
										inputs.push(sap.ui.getCore().byId("idGuia"));
									}
									if (sap.ui.getCore().byId("idCheckDodMaterial").getSelected()) {
										inputs.push(sap.ui.getCore().byId("idDodMaterial"));
									}
									if (sap.ui.getCore().byId("idCheckHess").getSelected()) {
										inputs.push(sap.ui.getCore().byId("idHess"));
									}
									if (sap.ui.getCore().byId("idCheckDesMaterial").getSelected()) {
										inputs.push(sap.ui.getCore().byId("idDesMaterial"));
									}
									if (inputs.length === 0) {
										sap.m.MessageToast.show("No ha seleccionado ningún filtro.");
									} else {
										jQuery.each(inputs, function (i, input) {
											if (!input.getValue()) {
												input.setValueState("Error");
												canContinue = false;
											} else {
												input.setValueState("None");
											}
										});
										if (canContinue) {
											var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();
											var aFilters = [];
											var filter = new sap.ui.model.Filter("DE_TIPO", sap.ui.model.FilterOperator.EQ, comboKey);
											aFilters.push(filter);
											jQuery.each(inputs, function (i, input) {
												var valor = input.getValue();
												var idCampo = input.getId();
												if (idCampo === "idFecVale") {
													filter = new sap.ui.model.Filter("DE_FEC_REGISTRO", sap.ui.model.FilterOperator.Contains, valor);
													aFilters.push(filter);
												} else if (idCampo === "idNroVale") {
													if (comboKey === "M") {
														filter = new sap.ui.model.Filter("DE_NUMERO_ORDEN", sap.ui.model.FilterOperator.Contains, valor);
														aFilters.push(filter);
													} else {
														filter = new sap.ui.model.Filter("DE_NUMERO_ORDEN", sap.ui.model.FilterOperator.Contains, valor);
														aFilters.push(filter);
													}
												} else if (idCampo === "idGuia") {
													filter = new sap.ui.model.Filter("DE_GUIA_REMISION", sap.ui.model.FilterOperator.Contains, valor);
													aFilters.push(filter);
												} else if (idCampo === "idDodMaterial") {
													filter = new sap.ui.model.Filter("DE_DOC_MATERIAL", sap.ui.model.FilterOperator.Contains, valor);
													aFilters.push(filter);
												} else if (idCampo === "idHess") {
													filter = new sap.ui.model.Filter("DE_HOJA_ENTRADA", sap.ui.model.FilterOperator.Contains, valor);
													aFilters.push(filter);
												} else if (idCampo === "idDesMaterial") {
													filter = new sap.ui.model.Filter("DE_DESCRIPCION", sap.ui.model.FilterOperator.Contains, valor);
													aFilters.push(filter);
												}
											});

											var binding = oTableItem.getBinding("rows");
											binding.filter(aFilters, "Application");
										} else {
											var dialogMensaje = new sap.m.Dialog({
												draggable: true,
												resizable: true,
												contentWidth: "370px",
												title: "Mensaje de alerta",
												content: [
													new sap.m.Label({
														text: "Se requiere ingresar todos los campos.",
														wrapping: true,
														width: "100%"
													})
												],
												state: "Warning",
												type: "Message",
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
									}

								}.bind(this)
							}),
							new sap.m.Button({
								tooltip: "Remover los filtros",
								text: "Remover",
								icon: "sap-icon://clear-filter",
								visible: true,
								press: function () {
									var inputs = [sap.ui.getCore().byId("idFecVale"),
									sap.ui.getCore().byId("idNroVale"),
									sap.ui.getCore().byId("idGuia"),
									sap.ui.getCore().byId("idDodMaterial"),
									sap.ui.getCore().byId("idDesMaterial"),
									sap.ui.getCore().byId("idHess")
									];
									jQuery.each(inputs, function (i, input) {
										input.setValueState("None");
									});
									var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();
									var aFilters = [];
									var filter = new sap.ui.model.Filter("DE_TIPO", sap.ui.model.FilterOperator.EQ, comboKey);
									aFilters.push(filter);
									var binding = oTableItem.getBinding("rows");
									binding.filter(aFilters, "Application");
									sap.m.MessageToast.show("Se removieron los filtros.");
								}.bind(this)
							})

						]
					}),

					oTableItem,
					oTableSubTotal,
					new sap.m.Toolbar({
						width: "100%",
						height: "auto",
						content: [new sap.m.Label({
							design: "Bold",
							text: "Tabla de asignación por Documentos de ingreso"
						}), new sap.m.ToolbarSpacer({})]
					})
				],
				beginButton: new sap.m.Button({
					id: 'idButtonAceptar',
					text: 'Aceptar',
					type: 'Transparent',
					icon: 'sap-icon://accept',
					press: function () {

						oModel.setProperty("/listOrdenCompraSelect", []);

						var listaValesIngreso = oModel.getProperty("/listaValesIngreso");
						var vector = [];
						var vector3 = [];
						for (var v = 0; v < listaValesIngreso.length; v++) {
							if (listaValesIngreso[v].selectItem) {
								vector.push(listaValesIngreso[v]);
							} else {
								vector3.push(listaValesIngreso[v]);
							}
						}
						oModel.setProperty("/listFaltanteValesIngreso", vector3);
						this.funObtenerSelecValesIngreso(oModel.getProperty("/listTotalValesIngreso"), oModel.getProperty(
							"/listFaltanteValesIngreso"));
						////debugger;
						oModel.setProperty(pathFacturaItem + "/clistItemsOrdenCompra", vector);
						console.log(vector);
						console.log(vector3);

						//Begin I@MM-21/12/2021-Ticket-2021-999
						var varSelecTipoCarga = this.getView().byId("idComboTipo").getSelectedItem().getKey();
						if (varSelecTipoCarga === "S") {
							console.log("H");
							var oVectorlistServValReferencial = oModel.getProperty("/tblServDetraccion");
							var oConteoMatServRef = 0;
							for (var i = 0; i < vector.length; i++) {
								for (var j = 0; j < oVectorlistServValReferencial.length; j++) {
									if (parseInt(vector[i].DE_NUM_SERVICIO, 10).toString() === oVectorlistServValReferencial[j].DE_NUM_SERVICIO/*  &&
										oVectorlistServValReferencial[j].FLAG2 === "X" */) {
										oConteoMatServRef++;
									}
								}
							}

							if (oConteoMatServRef > 0) {
								//this.metDialogValorReferencial(); //@MM-20240805
								this.getView().byId("idLabelValorReferencial").setVisible(true); //I@MM-21/12/2021-Ticket-2021-999
								this.getView().byId("idValorReferencial").setVisible(true); //I@MM-21/12/2021-Ticket-2021-999
								this.getView().byId("idUdpLabelValorReferencial").setVisible(true); //I@MM-21/12/2021-Ticket-2021-999
							} else {
								this.getView().byId("idLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
								this.getView().byId("idValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
								this.getView().byId("idUdpLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
							}
						} else if (varSelecTipoCarga === "M") {
							console.log("M");
						}
						//End I@MM-21/12/2021-Ticket-2021-999

						this.subTotalOrdenCompra(vector);
						oDialogSelectItems.close();

						// MAURO 20211014
						var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();
						var oTblDetraccion = oModel.getProperty("/tblDetraccion");
						var oTblServDetraccion = oModel.getProperty("/tblServDetraccion");
						var oTblMatDetraccion = oModel.getProperty("/tblMatDetraccion");
						console.log(oTblDetraccion);
						console.log(oTblServDetraccion);
						console.log(oTblMatDetraccion);
						var oVectorCodMatServ = [];
						var oLlaveCodMatServ = {};

						console.log(listaValesIngreso);
						for (var i = 0; i < listaValesIngreso.length; i++) {
							if (listaValesIngreso[i].selectItem) {
								if (comboKey === "M") {
									oLlaveCodMatServ = {};
									oLlaveCodMatServ.DE_NUM_MATERIAL = parseInt(listaValesIngreso[i].DE_NUM_MATERIAL, 10).toString();
									oVectorCodMatServ.push(oLlaveCodMatServ);
								} else {
									oLlaveCodMatServ = {};
									oLlaveCodMatServ.DE_NUM_SERVICIO = parseInt(listaValesIngreso[i].DE_NUM_SERVICIO, 10).toString();
									oVectorCodMatServ.push(oLlaveCodMatServ);
								}
							}
						}
						console.log(oVectorCodMatServ);

						console.log(this.oGlobalCodTipoDetraccion);
						if (this.oGlobalCodTipoDetraccion === "" || this.oGlobalCodTipoDetraccion === undefined || this.oGlobalCodTipoDetraccion ===
							"-----") {
							var oVectorDet = [];
							var oLlaveDet = {};
							if (comboKey === "M") {
								for (var i = 0; i < oVectorCodMatServ.length; i++) {
									for (var j = 0; j < oTblMatDetraccion.length; j++) {
										if (oVectorCodMatServ[i].DE_NUM_MATERIAL === oTblMatDetraccion[j].DE_NUM_MATERIAL) {
											oLlaveDet = {};
											oLlaveDet.NUMTP = oTblMatDetraccion[j].NUMTP;
											oLlaveDet.FLAG2 = oTblMatDetraccion[j].FLAG2; //20220310
											oVectorDet.push(oLlaveDet);
										}
									}
								}
							} else {
								for (var i = 0; i < oVectorCodMatServ.length; i++) {
									for (var j = 0; j < oTblServDetraccion.length; j++) {
										if (oVectorCodMatServ[i].DE_NUM_SERVICIO === oTblServDetraccion[j].DE_NUM_SERVICIO) {
											oLlaveDet = {};
											oLlaveDet.NUMTP = oTblServDetraccion[j].NUMTP;
											oLlaveDet.FLAG2 = oTblServDetraccion[j].FLAG2; //20220310
											oVectorDet.push(oLlaveDet);
										}
									}
								}
							}
							console.log(oVectorDet);

							var oContDetNA = 0;
							for (var i = 0; i < oVectorDet.length; i++) {
								if (oVectorDet[i].NUMTP !== "N.A." || oVectorDet[i].NUMTP !== "NA") {
									oContDetNA++;
								}
							}

							if (oContDetNA === 0) {
								console.log("No existe Detracción");
								var oCodFinalDetraccion = "N.A.";
								console.log(oCodFinalDetraccion);

								var oDesFinalDetraccion = "NO APLICA";
								console.log(oDesFinalDetraccion);

								console.log(this.oGlobalCodMontoTotal); //20220511
								this.oGlobalCodMontoDetraccion = this.funObtenerMonto(oCodFinalDetraccion); //20220511
								console.log(this.oGlobalCodMontoDetraccion); //20220511
								var varTipoDeCambio1 = 1;
								if (cabecera[8].value.trim() === "USD") {
									varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
								} else {
									varTipoDeCambio1 = 1;
								}
								console.log(varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) + " > " + parseFloat(this.oGlobalCodMontoDetraccion, 10)) //20220511
								var oResultadoFloat0 = parseFloat(this.oGlobalCodMontoTotal, 10);
								var oResultadoFloat1 = varTipoDeCambio1 * oResultadoFloat0;
								console.log(parseFloat(this.oGlobalCodMontoTotal));
								console.log(parseFloat(this.oGlobalCodMontoTotal, 10));
								console.log(oResultadoFloat1);

								//Begin I@MM-01/03/2022-Ticket-2022-581
								console.log(this.oGlobalSignSUNAT);
								console.log(this.oGlobalCodMontoTotal);
								console.log(this.oGlobalCodMontoDetraccion);
								if (this.oGlobalSignSUNAT.trim() === "") {
									if (cabecera[8].value.trim() === "USD") {
										varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
									} else {
										varTipoDeCambio1 = 1;
									}
									if (varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) >= parseFloat(this.oGlobalCodMontoDetraccion, 10)) {
										if (oCodFinalDetraccion === this.oGlobalCodTipoDetraccion) {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
											this.getView().byId("idValidacionDeta").setType("Success");
										} else {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida."); //20230608
											this.getView().byId("idValidacionDeta").setType("Success");
										}
									} else {
										this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
										this.getView().byId("idValidacionDeta").setType("Success");
									}
								} else {
									this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
									this.getView().byId("idValidacionDeta").setType("Success");
								}
								//End I@MM-01/03/2022-Ticket-2022-581

								this.verificarAsignaciónPosFactura();
							} else {
								console.log("Existe Detracción");
								var oVectorDetPri = [];
								var oLlaveDetPri = {};
								console.log(oVectorDet);
								for (var i = 0; i < oVectorDet.length; i++) {
									for (var j = 0; j < oTblDetraccion.length; j++) {
										if (oVectorDet[i].NUMTP === oTblDetraccion[j].NUMTP && oVectorDet[i].NUMTP !== "N.A."/* && oVectorDet[i].FLAG2 !== ""*/) { //20220310
											console.log(oVectorDet[i].FLAG2);
											oLlaveDetPri = {};
											oLlaveDetPri.NUMTP = oTblDetraccion[j].NUMTP;
											oLlaveDetPri.PRIORIDAD = oTblDetraccion[j].PRIORIDAD;
											oVectorDetPri.push(oLlaveDetPri);
										}
									}
								}
								console.log(oVectorDetPri);

								oVectorDetPri = this.eliminarDuplicadosJSON(oVectorDetPri);
								console.log(oVectorDetPri);

								oVectorDetPri = this.sortJSON(oVectorDetPri, "PRIORIDAD", "asc");
								console.log(oVectorDetPri);

								var oObtenerPrimerValor = "";
								if (oVectorDetPri.length !== 0) {
									oObtenerPrimerValor = oVectorDetPri[0].PRIORIDAD;
									var oVectorResultFin = [];
									var oLlaveResultFin = {};

									for (var i = 0; i < oVectorDetPri.length; i++) {
										if (oVectorDetPri[i].PRIORIDAD === oObtenerPrimerValor) {
											oLlaveResultFin = {};
											oLlaveResultFin.NUMTP = oVectorDetPri[i].NUMTP;
											oLlaveResultFin.PRIORIDAD = oVectorDetPri[i].PRIORIDAD;
											oVectorResultFin.push(oLlaveResultFin);
										}
									}
									console.log(oVectorResultFin);

									oVectorResultFin = this.sortJSON(oVectorResultFin, "NUMTP", "asc");
									console.log(oVectorResultFin);

									var oCodFinalDetraccion = oVectorResultFin[0].NUMTP;
									console.log(oCodFinalDetraccion);

									var oDesFinalDetraccion = "";
									for (var i = 0; i < oTblDetraccion.length; i++) {
										if (oTblDetraccion[i].NUMTP === oCodFinalDetraccion) {
											oDesFinalDetraccion = oTblDetraccion[i].NTBEZ;
										}
									}
									console.log(oDesFinalDetraccion);

									console.log(this.oGlobalCodMontoTotal); //20220511
									this.oGlobalCodMontoDetraccion = this.funObtenerMonto(oCodFinalDetraccion); //20220511
									console.log(this.oGlobalCodMontoDetraccion); //20220511
									// s4h
									if (cabecera[8].value.trim() === "USD") {
										varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
									} else {
										varTipoDeCambio1 = 1;
									}
									console.log(varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) + " > " + parseFloat(this.oGlobalCodMontoDetraccion, 10)) //20220511
									var oResultadoFloat0 = parseFloat(this.oGlobalCodMontoTotal, 10);
									var oResultadoFloat1 = varTipoDeCambio1 * oResultadoFloat0;
									console.log(parseFloat(this.oGlobalCodMontoTotal));
									console.log(parseFloat(this.oGlobalCodMontoTotal, 10));
									console.log(oResultadoFloat1);

								}

								//Begin I@MM-01/03/2022-Ticket-2022-581
								console.log(this.oGlobalSignSUNAT);
								console.log(this.oGlobalCodMontoTotal);
								console.log(this.oGlobalCodMontoDetraccion);
								if (this.oGlobalSignSUNAT.trim() === "") {
									if (cabecera[8].value.trim() === "USD") {
										varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
									} else {
										varTipoDeCambio1 = 1;
									}
									if (varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) >= parseFloat(this.oGlobalCodMontoDetraccion, 10)) {
										if (oCodFinalDetraccion === this.oGlobalCodTipoDetraccion) {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
											this.getView().byId("idValidacionDeta").setType("Success");
										} else {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida."); //20230608
											this.getView().byId("idValidacionDeta").setType("Success");
										}
									} else {
										this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
										this.getView().byId("idValidacionDeta").setType("Success");
									}
								} else {
									this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
									this.getView().byId("idValidacionDeta").setType("Success");
								}
								//End I@MM-01/03/2022-Ticket-2022-581

								this.verificarAsignaciónPosFactura();
							}
						} else {
							var oVectorDet = [];
							var oLlaveDet = {};
							if (comboKey === "M") {
								for (var i = 0; i < oVectorCodMatServ.length; i++) {
									for (var j = 0; j < oTblMatDetraccion.length; j++) {
										if (oVectorCodMatServ[i].DE_NUM_MATERIAL === oTblMatDetraccion[j].DE_NUM_MATERIAL) {
											oLlaveDet = {};
											oLlaveDet.NUMTP = oTblMatDetraccion[j].NUMTP;
											oLlaveDet.FLAG2 = oTblMatDetraccion[j].FLAG2; //20220310
											oVectorDet.push(oLlaveDet);
										}
									}
								}
							} else {
								for (var i = 0; i < oVectorCodMatServ.length; i++) {
									for (var j = 0; j < oTblServDetraccion.length; j++) {
										if (oVectorCodMatServ[i].DE_NUM_SERVICIO === oTblServDetraccion[j].DE_NUM_SERVICIO) {
											oLlaveDet = {};
											oLlaveDet.NUMTP = oTblServDetraccion[j].NUMTP;
											oLlaveDet.FLAG2 = oTblServDetraccion[j].FLAG2; //20220310
											oVectorDet.push(oLlaveDet);
										}
									}
								}
							}
							console.log(oVectorDet);

							var oContDetNA = 0;
							for (var i = 0; i < oVectorDet.length; i++) {
								if (oVectorDet[i].NUMTP !== "N.A." || oVectorDet[i].NUMTP !== "NA") {
									oContDetNA++;
								}
							}

							if (oContDetNA === 0) {
								console.log("No existe Detracción");
								var oCodFinalDetraccion = "N.A.";
								console.log(oCodFinalDetraccion);

								var oDesFinalDetraccion = "NO APLICA";
								console.log(oDesFinalDetraccion);

								console.log(this.oGlobalCodMontoTotal); //20220511
								this.oGlobalCodMontoDetraccion = this.funObtenerMonto(oCodFinalDetraccion); //20220511
								console.log(this.oGlobalCodMontoDetraccion); //20220511
								if (cabecera[8].value.trim() === "USD") {
									varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
								} else {
									varTipoDeCambio1 = 1;
								}
								console.log(varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) + " > " + parseFloat(this.oGlobalCodMontoDetraccion, 10)) //20220511
								var oResultadoFloat0 = parseFloat(this.oGlobalCodMontoTotal, 10);
								var oResultadoFloat1 = varTipoDeCambio1 * oResultadoFloat0;
								console.log(parseFloat(this.oGlobalCodMontoTotal));
								console.log(parseFloat(this.oGlobalCodMontoTotal, 10));
								console.log(oResultadoFloat1);

								//Begin I@MM-01/03/2022-Ticket-2022-581
								console.log(this.oGlobalSignSUNAT);
								console.log(this.oGlobalCodMontoTotal);
								console.log(this.oGlobalCodMontoDetraccion);
								if (this.oGlobalSignSUNAT.trim() === "") {
									if (cabecera[8].value.trim() === "USD") {
										varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
									} else {
										varTipoDeCambio1 = 1;
									}
									if (varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) >= parseFloat(this.oGlobalCodMontoDetraccion, 10)) {
										if (oCodFinalDetraccion === this.oGlobalCodTipoDetraccion) {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
											this.getView().byId("idValidacionDeta").setType("Success");
										} else {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida."); //20230608
											this.getView().byId("idValidacionDeta").setType("Success");
										}
									} else {
										this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
										this.getView().byId("idValidacionDeta").setType("Success");
									}
								} else {
									this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
									this.getView().byId("idValidacionDeta").setType("Success");
								}
								//End I@MM-01/03/2022-Ticket-2022-581

								this.verificarAsignaciónPosFactura();
							} else {
								console.log("Existe Detracción");
								var oVectorDetPri = [];
								var oLlaveDetPri = {};
								console.log(oVectorDet);
								for (var i = 0; i < oVectorDet.length; i++) {
									for (var j = 0; j < oTblDetraccion.length; j++) {
										if (oVectorDet[i].NUMTP === oTblDetraccion[j].NUMTP && oVectorDet[i].NUMTP !== "N.A."/* && oVectorDet[i].FLAG2 !== ""*/) { //20220310
											console.log(oVectorDet[i].FLAG2);
											oLlaveDetPri = {};
											oLlaveDetPri.NUMTP = oTblDetraccion[j].NUMTP;
											oLlaveDetPri.PRIORIDAD = oTblDetraccion[j].PRIORIDAD;
											oVectorDetPri.push(oLlaveDetPri);
										}
									}
								}
								console.log(oVectorDetPri);

								oVectorDetPri = this.eliminarDuplicadosJSON(oVectorDetPri);
								console.log(oVectorDetPri);

								oVectorDetPri = this.sortJSON(oVectorDetPri, "PRIORIDAD", "asc");
								console.log(oVectorDetPri);

								var oObtenerPrimerValor = "";
								if (oVectorDetPri.length !== 0) {
									oObtenerPrimerValor = oVectorDetPri[0].PRIORIDAD;
									var oVectorResultFin = [];
									var oLlaveResultFin = {};

									for (var i = 0; i < oVectorDetPri.length; i++) {
										if (oVectorDetPri[i].PRIORIDAD === oObtenerPrimerValor) {
											oLlaveResultFin = {};
											oLlaveResultFin.NUMTP = oVectorDetPri[i].NUMTP;
											oLlaveResultFin.PRIORIDAD = oVectorDetPri[i].PRIORIDAD;
											oVectorResultFin.push(oLlaveResultFin);
										}
									}
									console.log(oVectorResultFin);

									oVectorResultFin = this.sortJSON(oVectorResultFin, "NUMTP", "asc");
									console.log(oVectorResultFin);

									var oCodFinalDetraccion = oVectorResultFin[0].NUMTP;
									console.log(oCodFinalDetraccion);

									var oDesFinalDetraccion = "";
									for (var i = 0; i < oTblDetraccion.length; i++) {
										if (oTblDetraccion[i].NUMTP === oCodFinalDetraccion) {
											oDesFinalDetraccion = oTblDetraccion[i].NTBEZ;
										}
									}
									console.log(oDesFinalDetraccion);

									console.log(this.oGlobalCodMontoTotal); //20220511
									this.oGlobalCodMontoDetraccion = this.funObtenerMonto(oCodFinalDetraccion); //20220511
									console.log(this.oGlobalCodMontoDetraccion); //20220511
									if (cabecera[8].value.trim() === "USD") {
										varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
									} else {
										varTipoDeCambio1 = 1;
									}
									console.log(varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) + " > " + parseFloat(this.oGlobalCodMontoDetraccion, 10)) //20220511
									var oResultadoFloat0 = parseFloat(this.oGlobalCodMontoTotal, 10);
									var oResultadoFloat1 = varTipoDeCambio1 * oResultadoFloat0;
									console.log(parseFloat(this.oGlobalCodMontoTotal));
									console.log(parseFloat(this.oGlobalCodMontoTotal, 10));
									console.log(oResultadoFloat1);

								}

								//Begin I@MM-01/03/2022-Ticket-2022-581
								console.log(this.oGlobalSignSUNAT);
								console.log(this.oGlobalCodMontoTotal);
								console.log(this.oGlobalCodMontoDetraccion);
								if (this.oGlobalSignSUNAT.trim() === "") {
									if (cabecera[8].value.trim() === "USD") {
										varTipoDeCambio1 = oModel.getProperty("/oGlobalTipoDeCambio");
									} else {
										varTipoDeCambio1 = 1;
									}
									if (varTipoDeCambio1 * parseFloat(this.oGlobalCodMontoTotal, 10) >= parseFloat(this.oGlobalCodMontoDetraccion, 10)) {
										if (oCodFinalDetraccion === this.oGlobalCodTipoDetraccion) {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
											this.getView().byId("idValidacionDeta").setType("Success");
										} else {
											this.getView().byId("idValidacionDeta").setText("Detracción establecida."); //20230608
											this.getView().byId("idValidacionDeta").setType("Success");
										}
									} else {
										this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
										this.getView().byId("idValidacionDeta").setType("Success");
									}
								} else {
									this.getView().byId("idValidacionDeta").setText("Detracción establecida.");
									this.getView().byId("idValidacionDeta").setType("Success");
								}
								//End I@MM-01/03/2022-Ticket-2022-581

								this.verificarAsignaciónPosFactura();
							}
						}
						// MAURO 20211014
					}.bind(this)
				}),
				endButton: new sap.m.Button({
					icon: "sap-icon://cancel",
					text: "Cerrar",
					press: function () {
						oDialogSelectItems.close();
					}.bind(this)
				}),
				afterClose: function () {
					oDialogSelectItems.destroy();
					oModel.setProperty("/listaValesIngreso", listaValesIngresoSalvado);
				}.bind(this),
				afterOpen: function () {
					oTable.getBinding("rows").refresh(true);
					var comboKey = this.getView().byId("idComboTipo").getSelectedItem().getKey();

					var aFilters = [];
					var filter = new sap.ui.model.Filter("DE_TIPO", sap.ui.model.FilterOperator.EQ, comboKey);
					aFilters.push(filter);
					filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, usuarioLogin);
					aFilters.push(filter);
					filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, this.varRucDeLaEmpresa);
					aFilters.push(filter);
					var binding = oTableItem.getBinding("rows");
					binding.filter(aFilters, "Application");
				}.bind(this)
			});
			oDialogSelectItems.addStyleClass("sapUiSizeCompact");
			/*	var oTable = new sap.m.Table("idTableItemSeleccionados", {
					minScreenWidth: "Tablet",
					hAlign: "Center",
					columns: [
						new sap.m.Column({
							header: new sap.m.Label({
								text: "Numero de Orden",
								hAlign: "Center",
								demandPopin: "true"
							})
						}),
						new sap.m.Column({
							header: new sap.m.Label({
								text: "Posición",
								hAlign: "Center",
								demandPopin: "true"
							})
						}),
						new sap.m.Column({
							header: new sap.m.Label({
								text: "Material",
								hAlign: "Center",
								demandPopin: "true"
							})
						}),
						new sap.m.Column({
							header: new sap.m.Label({
								text: "Monto",
								hAlign: "Center",
								demandPopin: "true"
							})
						}),
						new sap.m.Column({
							header: new sap.m.Label({
								text: "Disponible",
								hAlign: "Center",
								demandPopin: "true"
							})
						}),
						new sap.m.Column({
							header: new sap.m.Label({
								text: "Monto de Pedido",
								hAlign: "Center",
								demandPopin: "true"
							})
						}),
						new sap.m.Column({
							header: new sap.m.Label({
								text: "",
								hAlign: "Center",
								demandPopin: "true"
							})
						})
					],
					items: {
						path: 'myParam>/listOrdenCompraSelect',
						template: new sap.m.ColumnListItem({
							vAlign: "Middle",
							hAlign: "Center",
							selectionMode: "Single",
							cells: [
								new sap.m.Text({
									text: "{myParam>cOrdenCompraSelectNumOrden}",
									textAlign: "Center"
								}),
								new sap.m.Text({
									text: "{myParam>cOrdenCompraSelectPosicion}",
									textAlign: "Center"
								}),
								new sap.m.Text({
									text: "{myParam>cOrdenCompraSelectMaterial}",
									textAlign: "Center"
								}),
								new sap.m.Text({
									text: "{myParam>cOrdenCompraSelectMonto}",
									textAlign: "Center"
								}),
								new sap.m.Text({
									text: "{myParam>cOrdenCompraSelectDisponible}",
									textAlign: "Center"
								}),
								new sap.m.Text({
									text: "{myParam>cOrdenCompraSelectMontoPedido}",
									textAlign: "Center"
								}),
								new sap.m.Button({
									type: "Transparent",
									icon: "sap-icon://decline",
									width: "10%",
									press: function (evt) {

										// Llamar modelo
										var oThis = this;
										var oModel = oThis.getView().getModel("myParam");

										// Obtener los datos del Item selecconados
										var oItem = evt.getSource();
										var oContext = oItem.getBindingContext("myParam");

										// Obtener el ID principal de lo seleccionado
										var vEliLaborID = oContext.getPath();
										var varId = vEliLaborID;
										var vEliLaborIDNew = varId.substring(vEliLaborID.length, vEliLaborID.length - 1);

										// Procedimiento
										var oEmployees = oModel.getProperty("/listOrdenCompraSelect");

										oEmployees.splice(vEliLaborIDNew, 1);

										// Actualizar la tabla listLabores
										oModel.setProperty("/listOrdenCompraSelect", oEmployees);

									}.bind(this)
								})
							]
						})
					}
				});
				oTable.setModel(myParam, "myParam");
				oDialogSelectItems.addContent(oTable);*/

			if (!selectedItem) {
				this.getView().byId("idComboTipo").setValueState("Error");
				var dialogMensaje = new sap.m.Dialog({
					draggable: true,
					resizable: true,
					contentWidth: "370px",
					title: "Mensaje de alerta",
					content: [
						new sap.m.Label({
							text: "Se requiere seleccionar un tipo de vale.",
							wrapping: true,
							width: "100%"
						})
					],
					state: "Warning",
					type: "Message",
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
				this.getView().byId("idComboTipo").setValueState("None");
				oDialogSelectItems.open();
			}
		},

		sortJSON: function (data, key, orden) { // MAURO 20211014
			return data.sort(function (a, b) {
				var x = parseInt(a[key], 10), //20220310
					y = parseInt(b[key], 10); //20220310
				console.log(x);
				console.log(y);

				if (orden === 'asc') {
					return ((x < y) ? -1 : ((x > y) ? 1 : 0));
				}

				if (orden === 'desc') {
					return ((x > y) ? -1 : ((x < y) ? 1 : 0));
				}
			});
		},

		eliminarDuplicadosJSON: function (arr) { // MAURO 20211014
			return arr.reduce(function (p, c) {

				// create an identifying id from the object values
				var id = [c.NUMTP].join('|');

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

		changeCargaTipo: function (evt) {
			console.log("OK");
			var llave = evt.getSource().getSelectedItem().getKey();
			var dialogMensaje = new sap.m.Dialog({
				draggable: true,
				resizable: true,
				contentWidth: "370px",
				title: "Mensaje de confirmación",
				content: [
					new sap.m.Label({
						text: "¿Está seguro de cambiar el tipo de carga?",
						wrapping: true,
						design: "Bold",
						width: "100%"
					}),
					new sap.m.Label({
						text: "Los documentos de ingreso asignados a la factura serán eliminados.",
						wrapping: true,
						width: "100%"
					})
				],
				state: "Warning",
				type: "Message",
				beginButton: new sap.m.Button({
					press: function () {
						dialogMensaje.close();
						var model = this.getView().getModel("myParam");
						var listItemDetalleFactura = model.getProperty("/listItemDetalleFactura");
						for (var a = 0; a < listItemDetalleFactura.length; a++) {
							listItemDetalleFactura[a].clistItemsOrdenCompra = [];
							listItemDetalleFactura[a].clistItemDetalleFacturaEstado = "Sin Asignar";
						}
						model.setProperty("/listItemDetalleFactura", listItemDetalleFactura);
						this.verificarAsignaciónPosFactura();
						model.setProperty("/listTablaDocumentos", []);
						this.getView().byId("idValidacionDoc").setText("Se requiere asignar todos los Documentos Sustentos de la factura.");
						this.getView().byId("idValidacionDoc").setType("Warning");
						this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
						this.limpiarPantalla2(); // MAURO 20211014
						console.log("OK");
						this.getView().byId("idValorReferencial").setValue(""); //I@MM-21/12/2021-Ticket-2021-999
						if (llave === "M") {
							this.getView().byId("idLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
							this.getView().byId("idValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
							this.getView().byId("idUdpLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
							console.log("S");
						}
					}.bind(this),
					text: "Aceptar"
				}),
				endButton: new sap.m.Button({
					press: function () {
						dialogMensaje.close();
						if (llave === "M") {
							this.getView().byId("idComboTipo").setSelectedKey("H");
							console.log("S");
						} else {
							this.getView().byId("idComboTipo").setSelectedKey("S");
							console.log("H");
						}
					}.bind(this),
					text: "Cancelar"
				}),
				afterClose: function () {
					dialogMensaje.destroy();
				},

				verticalScrolling: false
			});
			dialogMensaje.open();
		},
		subTotalOrdenCompra: function (contenido) {
			var myParam = this.getView().getModel("myParam");
			var total = 0;
			var valorNeto = parseFloat(myParam.getProperty(this.posFacturaGlobal + "/clistItemDetalleFacturaValorVenxItem")).toFixed(2);
			//var valorNetoMas5 = parseFloat(valorNeto) + 1;
			var varProcentajeAsigancionTol = (parseFloat(myParam.getProperty("/facturaSeleccionada/0/TOTALFACTURA")) * parseFloat(this.varVariableAsignacionTolerancia
				.toString()));
			var valorNetoMas5 = parseFloat(myParam.getProperty("/facturaSeleccionada/0/TOTALFACTURA")) + varProcentajeAsigancionTol;
			valorNetoMas5 = valorNetoMas5.toFixed(2);
			//var valorNetoMenos5 = parseFloat(valorNeto) - 1;
			var valorNetoMenos5 = parseFloat(myParam.getProperty("/facturaSeleccionada/0/TOTALFACTURA")) - varProcentajeAsigancionTol;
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
			this.verificarAsignaciónPosFactura();
		},
		verificarAsignaciónPosFactura: function () {
			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");
			var myParam = this.getView().getModel("myParam");
			var listaItem = myParam.getProperty("/listItemDetalleFactura");
			var asignado = true;
			var flag1 = this.getView().byId("idValidacionFacySunat1").getType();
			var flag2 = this.getView().byId("idValidacionFacySunat2").getType();
			var flag3 = this.getView().byId("idValidacionFacySunat3").getType();
			for (var i = 0; i < listaItem.length; i++) {
				if (listaItem[0].clistItemDetalleFacturaEstado !== "Asignado") {
					asignado = false;
				}
			}
			if (listaItem.length !== 0) {
				var vartamtblDocOK = oModel.getProperty("/listTablaDocumentos").length;
				if (asignado) {
					this.getView().byId("idValidacionFacAsig").setText("Todos los items de la factura asignadas.");
					this.getView().byId("idValidacionFacAsig").setType("Success");
					if (this.varContValidar === 4) {
						if (vartamtblDocOK !== 0 && this.getView().byId("idValidacionDoc").getType() !== "Warning" && this.getView().byId(
							"idValidacionDoc").getType() !== "Information") { // quitar || vartamtblDocOK === 0 20200116
							if (vartamtblDocOK !== 0 && this.getView().byId("idValidacionDeta").getType() !== "Warning" && this.getView().byId(
								"idValidacionDeta").getType() !== "Information" && (flag1 != 'Error' && flag2 != 'Error' && flag3 != 'Error')) { // MAURO 20211014
								this.getView().byId("idFacturar").setEnabled(true);
							} else {
								this.getView().byId("idFacturar").setEnabled(false);
							}
						} else {
							this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
						}
					} else {
						if (this.varEstadoSunat1 === "X") {
							this.getView().byId("idFacturar").setEnabled(false);
						} else {
							if (vartamtblDocOK !== 0 && this.getView().byId("idValidacionDoc").getType() !== "Warning" && this.getView().byId(
								"idValidacionDoc").getType() !== "Information") { // quitar || vartamtblDocOK === 0 20200116
								if (vartamtblDocOK !== 0 && this.getView().byId("idValidacionDeta").getType() !== "Warning" && this.getView().byId(
									"idValidacionDeta").getType() !== "Information" && (flag1 != 'Error' && flag2 != 'Error' && flag3 != 'Error')) { // MAURO 20211014
									this.getView().byId("idFacturar").setEnabled(true);
								} else {
									this.getView().byId("idFacturar").setEnabled(false);
								}
							} else {
								this.getView().byId("idFacturar").setEnabled(false); // poner validacion false
							}
						}
					}
				} else {
					this.getView().byId("idValidacionFacAsig").setText("Se requiere asignar todos los items de la factura.");
					this.getView().byId("idValidacionFacAsig").setType("Warning");
					this.getView().byId("idFacturar").setEnabled(false);
				}
			} else {
				this.getView().byId("idValidacionFacAsig").setText("Sin items a asignar.");
				this.getView().byId("idValidacionFacAsig").setType("Information");
				this.getView().byId("idFacturar").setEnabled(false);
			}
			/* 			if(flag1=='Error'&&flag2=='Error'&&flag3=='Error'){
							this.getView().byId("idFacturar").setEnabled(false);
						}else{
							this.getView().byId("idFacturar").setEnabled(true);
						} */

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
		fun_restar_dias: function (fecha, dias) { //MM-20240207-MEJORA
			fecha.setDate(fecha.getDate() - dias);
			return fecha;
		},
		btnAnadirCargarXMLTabla: async function (e) { //MM-20240207-MEJORA

			try {
				var o_dias = 5; //MM-20240207-MEJORA
				var oModel = this.getView().getModel("myParam");
				var varNameXML = this.getView().byId("idXML").getValue();
				var listItemDetalleFactura = oModel.getProperty("/listItemDetalleFactura");
				var listItemCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
				var fecha_fac=listItemCabeceraFactura.length>0?oModel.getProperty("/listItemCabeceraFactura")[1].value:"2030-01-01";

				var o_fec_1_h = new Date();
				o_fec_1_h.setHours(0, 0, 0, 0);


				var o_fec_1 = fecha_fac;

				var o_fec_1_i = new Date(o_fec_1 + " 00:00:00");
				var o_fec_1_g = this.fun_restar_dias(o_fec_1_h, o_dias);
				if (new Date(o_fec_1 + " 00:00:00")<=new Date(new Date().setDate(new Date().getDate() - 5))) {
					var dialog = new sap.m.Dialog({
						title: "Alerta",
						type: "Message",
						state: "Warning",
						content: new sap.m.Text({
							text: "La fecha de emisión que ingresaste  excede el límite permitido. Solo se aceptan facturas con una antigüedad máxima de 5 días calendario"
						}),
						beginButton: new sap.m.Button({
							text: "OK",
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
					return;
				}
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

						this.efectuarCargaFileXML3(); //MM-AJUSTES-20250603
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
									//this.efectuarCargaFileXML(); //D@MM-16/12/2021-Ticket-2021-999
									this.getView().byId("idLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
									this.getView().byId("idValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
									this.getView().byId("idUdpLabelValorReferencial").setVisible(false); //I@MM-21/12/2021-Ticket-2021-999
									this.getView().byId("idValorReferencial").setValue(""); //I@MM-21/12/2021-Ticket-2021-999
									this.efectuarCargaFileXML3(); //I@MM-16/12/2021-Ticket-2021-999 //MM-AJUSTES-20250603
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
							}.bind(this)
						}),
						afterClose: function () {
							dialog.destroy();
						}
					});
					dialog.open();
				}

			} catch (err) {
				console.log(err)
			 }
		},

		funSumarDias: function (oFecha, oDias) {

			oFecha.setDate(oFecha.getDate() + oDias);
			return oFecha;
		},
		//End I@MM-16/12/2021-Ticket-2021-999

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

		efectuarCargaFileXML4: function () { //MM-AJUSTES-20250603
			var oModel = this.getView().getModel("myParam");
			var usuarioLogin = oModel.getProperty("/usuarioLogin");
			var usuarioRuc = oModel.getProperty("/usuarioRuc");

			this.byId("idCodigoDetra2").setSelectedKey("NA");

			var file = sap.ui.getCore()._file;
			oModel.setProperty("/listOrdenCompraSelect", []);
			oModel.setProperty("/listItemDetalleFactura", []);
			oModel.setProperty("/listErrores", []);
			oModel.setProperty("/listTablaDocumentos", []);
			oModel.setProperty("/listSDocumentosSustentos", []); //20250925
			this.getView().setBusy(true);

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

							var varNumFacturaValid = "";
							var varNumFacturaValid1 = oModel2.getProperty("/cbc:ID");
							var varNumFacturaValid2 = oModel2.getProperty("/n2:ID");
							if (varNumFacturaValid1 !== "") {
								varNumFacturaValid = this.fun_completar_ceros(varNumFacturaValid1); //MM-AJUSTES-20250917
							} else if (varNumFacturaValid2 !== "") {
								varNumFacturaValid = this.fun_completar_ceros(varNumFacturaValid2); //MM-AJUSTES-20250917
							}
							var varVersionUBLValidar = "";
							var varVersionUBLValidar1 = oModel2.getProperty("/cbc:UBLVersionID");
							var varVersionUBLValidar2 = oModel2.getProperty("/n2:UBLVersionID");
							if (varVersionUBLValidar1 !== "") {
								varVersionUBLValidar = varVersionUBLValidar1;
							} else if (varVersionUBLValidar2 !== "") {
								varVersionUBLValidar = varVersionUBLValidar2;
							}

							//Begin I@MM-24/12/2021-Ticket-2021-525
							/*var varVersionFormaPagoValidar = "";
							var varVersionFormaPagoValidar1 = oModel2.getProperty("/cac:PaymentTerms/0/cbc:PaymentMeansID");
							var varVersionFormaPagoValidar2 = oModel2.getProperty("/cac:PaymentTerms/1/cbc:PaymentMeansID");
							console.log(varVersionFormaPagoValidar1);
							console.log(varVersionFormaPagoValidar2);
							if (varVersionFormaPagoValidar1 !== "" && varVersionFormaPagoValidar1 !== undefined) {
								varVersionFormaPagoValidar = varVersionFormaPagoValidar1;
							} else if (varVersionFormaPagoValidar2 !== "" && varVersionFormaPagoValidar2 !== undefined) {
								varVersionFormaPagoValidar = varVersionFormaPagoValidar2;
							}*/

							var varVersionFormaPagoValidar = "";
							this.varContador1 = 0;
							var varContador2 = 0;
							var varVersionFormaPagoValidar1 = "";
							while (this.varContador1 <= 5) {

								try {
									var varVersionFormaPagoValidar11 = oModel2.getProperty("/cac:PaymentTerms/" + varContador2 + "/cbc:ID");
									var varVersionFormaPagoValidar12 = oModel2.getProperty("/n1:PaymentTerms/" + varContador2 + "/n2:ID"); //OKOKOK2
									if (varVersionFormaPagoValidar11 !== "") {
										varVersionFormaPagoValidar1 = varVersionFormaPagoValidar11;
									} else if (varVersionFormaPagoValidar12 !== "") {
										varVersionFormaPagoValidar1 = varVersionFormaPagoValidar12;
									}
								} catch (error) {
									this.varContador1 = 6;
								}
								console.log(varVersionFormaPagoValidar1);

								if (varVersionFormaPagoValidar1 === "FormaPago" || varVersionFormaPagoValidar1 === "formaPago") {
									this.varContador1 = 6;
								}
								console.log(varVersionFormaPagoValidar1);
								this.varContador1++;
								varContador2++;
							}
							varVersionFormaPagoValidar = varVersionFormaPagoValidar1;
							console.log(varVersionFormaPagoValidar);
							//End I@MM-24/12/2021-Ticket-2021-525

							/*var matrixCodTipoDoc = [];
							var vectorCodTipoDoc = {};
							var tblmatrixCodsTipoDocTodos = oModel.getProperty("/tipoValeIngreso");
							oModel.setProperty("/tipoValeIngresoTotal", tblmatrixCodsTipoDocTodos);
							var varValidarCodTipoDoc = oModel2.getProperty("/cbc:InvoiceTypeCode");
							if(varValidarCodTipoDoc === "07"){
								
							}*/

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

								var varFecEmisionValidarFactura = "";
								var varFecEmisionValidarFactura1 = oModel2.getProperty("/cbc:IssueDate");
								var varFecEmisionValidarFactura2 = oModel2.getProperty("/n2:IssueDate");
								if (varFecEmisionValidarFactura1 !== "") {
									varFecEmisionValidarFactura = varFecEmisionValidarFactura1;
								} else if (varFecEmisionValidarFactura2 !== "") {
									varFecEmisionValidarFactura = varFecEmisionValidarFactura2;
								}

								varOpcionValidarFacturaFechaEmision = this.validarFacturaFechaEmision(varFecEmisionValidarFactura);
							} else {
								varOpcionValidarFacturaFechaEmision = "S";
							} */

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

									if (varVersionUBLValidar === "2.1") {
										///////////////////////////////////////////////////////////////////////////////
										var strCSV = evn.target.result; //string in CSV 
										var oModel2 = new sap.ui.model.xml.XMLModel();
										oModel2.setXML(strCSV);
										var sunatUsuario = oModel.getProperty("/sunatUsuario");
										var sunatContrasena = oModel.getProperty("/sunatContrasena");

										oModel.setProperty("/listItemCabeceraFactura", []);
										oModel.setProperty("/listItemDetalleFactura", []);
										var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
										var vectorDetalleFactura = oModel.getProperty("/listItemDetalleFactura");

										// Cabecera de la Factura

										var varVersionUBL = "";
										var varVersionUBL1 = oModel2.getProperty("/cbc:UBLVersionID");
										var varVersionUBL2 = oModel2.getProperty("/n2:UBLVersionID");
										if (varVersionUBL1 !== "") {
											varVersionUBL = varVersionUBL1;
										} else if (varVersionUBL2 !== "") {
											varVersionUBL = varVersionUBL2;
										}

										var varNumFactura = "";
										var varNumFactura1 = oModel2.getProperty("/cbc:ID");
										var varNumFactura2 = oModel2.getProperty("/n2:ID");
										if (varNumFactura1 !== "") {
											varNumFactura = this.fun_completar_ceros(varNumFactura1); //MM-AJUSTES-20250917
										} else if (varNumFactura2 !== "") {
											varNumFactura = this.fun_completar_ceros(varNumFactura2); //MM-AJUSTES-20250917
										}

										var varFecEmision = "";
										var varFecEmision1 = oModel2.getProperty("/cbc:IssueDate");
										var varFecEmision2 = oModel2.getProperty("/n2:IssueDate");
										if (varFecEmision1 !== "") {
											varFecEmision = varFecEmision1;
										} else if (varFecEmision2 !== "") {
											varFecEmision = varFecEmision2;
										}

										var varDireccion = "";
										var varDireccion = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PhysicalLocation/cbc:Description");

										//var varEmiRazonSocial = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
										var varEmiRazonSocial = "";
										var varEmiRazonSocial1 = oModel2.getProperty(
											"/cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
										var varEmiRazonSocial2 = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
										var varEmiRazonSocial3 = oModel2.getProperty(
											"/cac:AccountingSupplierParty/n5:Party/n5:PartyLegalEntity/n4:RegistrationName");
										var varEmiRazonSocial4 = oModel2.getProperty(
											"/cac:AccountingSupplierParty/n1:Party/n1:PartyLegalEntity/n2:RegistrationName");
										if (varEmiRazonSocial1 !== "") {
											varEmiRazonSocial = varEmiRazonSocial1;
										} else if (varEmiRazonSocial2 !== "") {
											varEmiRazonSocial = varEmiRazonSocial2;
										} else if (varEmiRazonSocial3 !== "") {
											varEmiRazonSocial = varEmiRazonSocial3;
										} else if (varEmiRazonSocial4 !== "") {
											varEmiRazonSocial = varEmiRazonSocial4;
										}

										//var varNomComercial = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
										var varNomComercial = "";
										var varNomComercial1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
										var varNomComercial2 = oModel2.getProperty("/cac:AccountingSupplierParty/n5:Party/n5:PartyName/n4:Name");
										var varNomComercial3 = oModel2.getProperty("/cac:AccountingSupplierParty/n1:Party/n1:PartyName/n2:Name");
										if (varNomComercial1 !== "") {
											varNomComercial = varNomComercial1;
										} else if (varNomComercial2 !== "") {
											varNomComercial = varNomComercial2;
										} else if (varNomComercial3 !== "") {
											varNomComercial = varNomComercial3;
										}

										var varRUCEmisor = "";
										var rucEmisor1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/CompanyID");
										var rucEmisor2 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyIdentification/cbc:ID");
										var rucEmisor3 = oModel2.getProperty("/cac:AccountingSupplierParty/cbc:CustomerAssignedAccountID");
										var rucEmisor4 = oModel2.getProperty("/cac:AccountingSupplierParty/n1:Party/n1:PartyIdentification/n2:ID");
										if (rucEmisor1.toString().trim() !== "") {
											varRUCEmisor = rucEmisor1;
										} else if (rucEmisor2.toString().trim() !== "") {
											varRUCEmisor = rucEmisor2;
										} else if (rucEmisor3.toString().trim() !== "") {
											varRUCEmisor = rucEmisor3;
										} else if (rucEmisor4.toString().trim() !== "") {
											varRUCEmisor = rucEmisor4;
										} else {
											varRUCEmisor = "";
										}

										if (varRUCEmisor.trim().toString() === usuarioLogin.trim().toString()) {

											//var varCodTipoDoc = oModel2.getProperty("/cbc:InvoiceTypeCode");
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

											//Begin I@MM-01/03/2022-Ticket-2022-581
											var varDetraccValidar = "";
											this.varContadorDetracc1 = 0;
											var varContadorDetracc2 = 0;
											this.varContadorDetracc3 = 0;
											var varDetraccValidar1 = "";
											while (this.varContadorDetracc1 === 0 && this.varContadorDetracc3 <= 5) {
												try {
													varDetraccValidar1 = oModel2.getProperty("/cac:PaymentTerms/" + varContadorDetracc2 + "/cbc:PaymentPercent");
												} catch (error) {
													this.varContadorDetracc1 = 1;
												}

												console.log(varDetraccValidar1);

												if (this.varContadorDetracc3 === 5) {
													varDetraccValidar1 = "";
												}

												varContadorDetracc2++;
												this.varContadorDetracc3++;
											}
											oModel.setProperty("/varGlobalListDetraccValidar1", varDetraccValidar1);
											//End I@MM-01/03/2022-Ticket-2022-581

											//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
											//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
											var varCodTipoDetraccion = varDetraccValidar1;

											// DETRACCIÓN
											var varCodDetraccion = "";
											var varCodDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");

											if (varCodDetraccion !== "") {
												var varTamCodigoDetr = oModel.getProperty("/tblDetraccion").length;
												var varoDataDetracciones = oModel.getProperty("/tblDetraccion");
												for (var k = 0; k < varTamCodigoDetr; k++) {
													if (parseInt(varoDataDetracciones[k].NUMTP) === parseInt(varCodDetraccion, 10)) {
														var comboDetra = this.getView().byId("idCodigoDetra2");
														var firstItem = comboDetra.getItems()[k];
														comboDetra.setSelectedItem(firstItem, true);
													}
												}
											} else {
												varCodDetraccion = "-----";
												var comboDetra = this.getView().byId("idCodigoDetra2");
												var firstItem = comboDetra.getItems()[0];
												comboDetra.setSelectedItem(firstItem, true);
											}

											// MAURO 20211014
											var oTblDetraccion = oModel.getProperty("/tblDetraccion");
											var oTblServDetraccion = oModel.getProperty("/tblServDetraccion");
											var oTblMatDetraccion = oModel.getProperty("/tblMatDetraccion");
											console.log(oTblDetraccion);
											console.log(oTblServDetraccion);
											console.log(oTblMatDetraccion);

											this.oGlobalCodTipoDetraccion = ""; // MAURO 20211014
											this.oGlobalCodMontoDetraccion = "0";
											//this.oGlobalCodTipoDetraccion = "17"; // MAURO 20211014
											for (var i = 0; i < oTblDetraccion.length; i++) {
												console.log(oTblDetraccion[i].NUMTP + " - " + varCodTipoDetraccion);
												if (oTblDetraccion[i].NUMTP === varCodTipoDetraccion) {
													this.oGlobalCodTipoDetraccion = varCodTipoDetraccion;
													//this.oGlobalCodMontoDetraccion = this.funObtenerIndMonto(varCodTipoDetraccion); //20220511
												}
											}

											console.log(this.oGlobalCodTipoDetraccion);
											if (this.oGlobalCodTipoDetraccion === "") {
												varCodTipoDetraccion = "";
											}
											console.log(varCodTipoDetraccion);
											// MAURO 20211014

											var varRUCReceptor = "";
											var rucReceptor1 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/CompanyID");
											var rucReceptor2 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyIdentification/cbc:ID");
											var rucReceptor3 = oModel2.getProperty("/cac:AccountingCustomerParty/cbc:CustomerAssignedAccountID");
											var rucReceptor4 = oModel2.getProperty("/n1:AccountingCustomerParty/n1:Party/n1:PartyIdentification/n2:ID");
											if (rucReceptor1.toString().trim() !== "") {
												varRUCReceptor = rucReceptor1;
											} else if (rucReceptor2.toString().trim() !== "") {
												varRUCReceptor = rucReceptor2;
											} else if (rucReceptor3.toString().trim() !== "") {
												varRUCReceptor = rucReceptor3;
											} else if (rucReceptor4.toString().trim() !== "") {
												varRUCReceptor = rucReceptor4;
											} else {
												varRUCReceptor = "";
											}

											if (varRUCReceptor === usuarioRuc) {

												var varRecRazonSocial = "";
												var recRazonSocial1 = oModel2.getProperty(
													"/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cbc:RegistrationName");
												var recRazonSocial2 = oModel2.getProperty(
													"/cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
												var recRazonSocial3 = oModel2.getProperty(
													"/n1:AccountingCustomerParty/n1:Party/n1:PartyLegalEntity/n2:RegistrationName");
												if (recRazonSocial1.toString().trim() !== "") {
													varRecRazonSocial = recRazonSocial1;
												} else if (recRazonSocial2.toString().trim() !== "") {
													varRecRazonSocial = recRazonSocial2;
												} else if (recRazonSocial3.toString().trim() !== "") {
													varRecRazonSocial = recRazonSocial3;
												} else {
													varRecRazonSocial = "";
												}

												//var varMoneda = oModel2.getProperty("/cbc:DocumentCurrencyCode");
												var varMoneda = "";
												var varMoneda1 = oModel2.getProperty("/cbc:DocumentCurrencyCode");
												var varMoneda2 = oModel2.getProperty("/n4:DocumentCurrencyCode");
												var varMoneda3 = oModel2.getProperty("/n2:DocumentCurrencyCode");
												if (varMoneda1 !== "") {
													varMoneda = varMoneda1;
												} else if (varMoneda2 !== "") {
													varMoneda = varMoneda2;
												} else if (varMoneda3 !== "") {
													varMoneda = varMoneda3;
												}

												//////////////////////////////////////////////////////////////////////////7
												//var varCabeTotalImporte = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
												var varCabeTotalImporte = "";
												var varCabeTotalImporte1 = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
												var varCabeTotalImporte2 = oModel2.getProperty("/n5:LegalMonetaryTotal/n4:PayableAmount");
												var varCabeTotalImporte3 = oModel2.getProperty("/n1:LegalMonetaryTotal/n2:PayableAmount");
												if (varCabeTotalImporte1 !== "") {
													varCabeTotalImporte = varCabeTotalImporte1;
												} else if (varCabeTotalImporte2 !== "") {
													varCabeTotalImporte = varCabeTotalImporte2;
												} else if (varCabeTotalImporte3 !== "") {
													varCabeTotalImporte = varCabeTotalImporte3;
												}

												//var varCabeTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
												var varCabeTotalIGV = "";
												var varCabeTotalIGV1 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
												var varCabeTotalIGV2 = oModel2.getProperty("/n5:TaxTotal/n4:TaxAmount");
												var varCabeTotalIGV3 = oModel2.getProperty("/n1:TaxTotal/n2:TaxAmount");
												if (varCabeTotalIGV1 !== "") {
													varCabeTotalIGV = varCabeTotalIGV1;
												} else if (varCabeTotalIGV2 !== "") {
													varCabeTotalIGV = varCabeTotalIGV2;
												} else if (varCabeTotalIGV3 !== "") {
													varCabeTotalIGV = varCabeTotalIGV3;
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
												oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);

												// Detalle de la Factura
												var cont = 1;
												var tamDetalleFactura = 0;
												var realizar = true;
												var texto = "";
												var textoVariable = "";
												var textoVariableCodigo = "";
												var InvoiceLine = oModel2.getProperty("/cac:InvoiceLine");
												var CreditNoteLine = oModel2.getProperty("/cac:CreditNoteLine");
												var InvoiceLine2 = oModel2.getProperty("/n5:InvoiceLine");
												var InvoiceLine3 = oModel2.getProperty("/n1:InvoiceLine");
												if (InvoiceLine.toString().trim() !== "") {
													texto = "/cac:InvoiceLine";
													textoVariable = "/cbc:InvoicedQuantity";
													textoVariableCodigo = "1";
												} else if (CreditNoteLine.toString().trim() !== "") {
													texto = "/cac:CreditNoteLine";
													textoVariable = "/cbc:CreditedQuantity";
													textoVariableCodigo = "1";
												} else if (InvoiceLine2.toString().trim() !== "") {
													texto = "/n5:InvoiceLine";
													textoVariable = "/n4:InvoicedQuantity";
													textoVariableCodigo = "2";
												} else if (InvoiceLine3.toString().trim() !== "") {
													texto = "/n1:InvoiceLine";
													textoVariable = "/n2:InvoicedQuantity";
													textoVariableCodigo = "3";
												} else {
													realizar = false;
												}

												if (realizar) {
													while (cont === 1) {
														try {
															if (textoVariableCodigo === "1") {
																oModel2.getProperty(texto + "/" + tamDetalleFactura + "/cbc:ID");
															} else if (textoVariableCodigo === "2") {
																oModel2.getProperty(texto + "/" + tamDetalleFactura + "/n4:ID");
															} else if (textoVariableCodigo === "3") {
																oModel2.getProperty(texto + "/" + tamDetalleFactura + "/n2:ID");
															}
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
													var valor3Codigo = "";
													var valor4Codigo = "";
													var descripcionTotal = "";
													var var1PorcentajeVal = "";
													var var2PorcentajeVal = "";
													for (var j = 0; j < tamDetalleFactura; j++) {
														llaveDetalle = {};

														//varPosicion[j] = oModel2.getProperty(texto + "/" + j + "/cbc:ID");
														var varPosicionD = "";
														var varPosicionD1 = oModel2.getProperty(texto + "/" + j + "/cbc:ID");
														var varPosicionD2 = oModel2.getProperty(texto + "/" + j + "/n2:ID");
														var varPosicionD3 = oModel2.getProperty(texto + "/" + j + "/n4:ID");
														if (varPosicionD1 !== "") {
															varPosicionD = varPosicionD1;
														} else if (varPosicionD2 !== "") {
															varPosicionD = varPosicionD2;
														} else if (varPosicionD3 !== "") {
															varPosicionD = varPosicionD3;
														}
														varPosicion[j] = varPosicionD;

														valor1Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:SellersItemIdentification/cbc:ID");
														valor2Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Value");
														valor3Codigo = oModel2.getProperty(texto + "/" + j + "/n5:Item/n5:SellersItemIdentification/n4:ID");
														valor4Codigo = oModel2.getProperty(texto + "/" + j + "/n1:Item/n1:SellersItemIdentification/n2:ID");
														if (valor1Codigo.toString().trim() !== "") {
															varCodigo[j] = valor1Codigo;
														} else if (valor2Codigo.toString().trim() !== "") {
															varCodigo[j] = valor2Codigo;
														} else if (valor3Codigo.toString().trim() !== "") {
															varCodigo[j] = valor3Codigo;
														} else if (valor4Codigo.toString().trim() !== "") {
															varCodigo[j] = valor4Codigo;
														} else {
															varCodigo[j] = "";
														}

														//varDescripcion[j] = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
														var varDescripcionD1 = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
														var varDescripcionD2 = oModel2.getProperty(texto + "/" + j + "/n5:Item/n4:Description");
														var varDescripcionD3 = oModel2.getProperty(texto + "/" + j + "/n1:Item/n2:Description");
														if (varDescripcionD1.toString().trim() !== "") {
															varDescripcion[j] = varDescripcionD1;
														} else if (varDescripcionD2.toString().trim() !== "") {
															varDescripcion[j] = varDescripcionD2;
														} else if (varDescripcionD3.toString().trim() !== "") {
															varDescripcion[j] = varDescripcionD3;
														} else {
															varDescripcion[j] = "";
														}

														//descripcionTotal = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
														var descripcionTotalD1 = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
														var descripcionTotalD2 = oModel2.getProperty(texto + "/" + j + "/n5:Item/cac:AdditionalItemProperty/cbc:Name");
														if (descripcionTotalD1.toString().trim() !== "") {
															descripcionTotal = descripcionTotalD1;
														} else if (descripcionTotalD2.toString().trim() !== "") {
															descripcionTotal = descripcionTotalD2;
														} else {
															descripcionTotal = "";
														}

														if (descripcionTotal.toString().trim() !== "") {
															varDescripcion[j] = varDescripcion[j] + " - " + descripcionTotal;
														}

														varUnidMedida[j] = oModel2.getProperty(texto + "/" + j + textoVariable + "/@unitCode");

														varCantidad[j] = oModel2.getProperty(texto + "/" + j + textoVariable);

														//varAfectacionIGV[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
														var varAfectacionIGVD1 = oModel2.getProperty(texto + "/" + j +
															"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
														var varAfectacionIGVD2 = oModel2.getProperty(texto + "/" + j +
															"/n5:TaxTotal/n5:TaxSubtotal/n5:TaxCategory/n5:TaxScheme/n4:Name");
														var varAfectacionIGVD3 = oModel2.getProperty(texto + "/" + j +
															"/n1:TaxTotal/n1:TaxSubtotal/n1:TaxCategory/n1:TaxScheme/n2:Name");
														if (varAfectacionIGVD1.toString().trim() !== "") {
															varAfectacionIGV[j] = varAfectacionIGVD1;
														} else if (varAfectacionIGVD2.toString().trim() !== "") {
															varAfectacionIGV[j] = varAfectacionIGVD2;
														} else if (varAfectacionIGVD3.toString().trim() !== "") {
															varAfectacionIGV[j] = varAfectacionIGVD3;
														} else {
															varAfectacionIGV[j] = "";
														}

														//varPrecioUnitxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
														var varPrecioUnitxItemD1 = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
														var varPrecioUnitxItemD2 = oModel2.getProperty(texto + "/" + j + "/n5:Price/n4:PriceAmount");
														var varPrecioUnitxItemD3 = oModel2.getProperty(texto + "/" + j + "/n1:Price/n2:PriceAmount");
														if (varPrecioUnitxItemD1.toString().trim() !== "") {
															varPrecioUnitxItem[j] = varPrecioUnitxItemD1;
														} else if (varPrecioUnitxItemD2.toString().trim() !== "") {
															varPrecioUnitxItem[j] = varPrecioUnitxItemD2;
														} else if (varPrecioUnitxItemD3.toString().trim() !== "") {
															varPrecioUnitxItem[j] = varPrecioUnitxItemD3;
														} else {
															varPrecioUnitxItem[j] = "";
														}

														//varPrecioVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
														var varPrecioVentaxItemD1 = oModel2.getProperty(texto + "/" + j +
															"/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
														var varPrecioVentaxItemD2 = oModel2.getProperty(texto + "/" + j +
															"/n5:PricingReference/n5:AlternativeConditionPrice/n4:PriceAmount");
														var varPrecioVentaxItemD3 = oModel2.getProperty(texto + "/" + j +
															"/n1:PricingReference/n1:AlternativeConditionPrice/n2:PriceAmount");
														if (varPrecioVentaxItemD1.toString().trim() !== "") {
															varPrecioVentaxItem[j] = varPrecioVentaxItemD1;
														} else if (varPrecioVentaxItemD2.toString().trim() !== "") {
															varPrecioVentaxItem[j] = varPrecioVentaxItemD2;
														} else if (varPrecioVentaxItemD3.toString().trim() !== "") {
															varPrecioVentaxItem[j] = varPrecioVentaxItemD3;
														} else {
															varPrecioVentaxItem[j] = "";
														}

														//varTotalIGVxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
														var varTotalIGVxItemD1 = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
														var varTotalIGVxItemD2 = oModel2.getProperty(texto + "/" + j + "/n5:TaxTotal/n4:TaxAmount");
														var varTotalIGVxItemD3 = oModel2.getProperty(texto + "/" + j + "/n1:TaxTotal/n2:TaxAmount");
														if (varTotalIGVxItemD1.toString().trim() !== "") {
															varTotalIGVxItem[j] = varTotalIGVxItemD1;
														} else if (varTotalIGVxItemD2.toString().trim() !== "") {
															varTotalIGVxItem[j] = varTotalIGVxItemD2;
														} else if (varTotalIGVxItemD3.toString().trim() !== "") {
															varTotalIGVxItem[j] = varTotalIGVxItemD3;
														} else {
															varTotalIGVxItem[j] = "";
														}

														//varValorVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
														var varValorVentaxItemD1 = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
														var varValorVentaxItemD2 = oModel2.getProperty(texto + "/" + j + "/n2:LineExtensionAmount");
														if (varValorVentaxItemD1.toString().trim() !== "") {
															varValorVentaxItem[j] = varValorVentaxItemD1;
														} else if (varValorVentaxItemD2.toString().trim() !== "") {
															varValorVentaxItem[j] = varValorVentaxItemD2;
														} else {
															varValorVentaxItem[j] = "";
														}

														//if (parseFloat(varPrecioUnitxItem[j], 10) > parseFloat(varPrecioVentaxItem[j], 10)) { //MM-20241031-OBS
														varPrecioUnitxItem[j] = parseFloat(varValorVentaxItem[j], 10) / parseFloat(varCantidad[j], 10);
														//}

														varValortotalNetoXItem[j] = parseFloat(varTotalIGVxItem[j], 10) + parseFloat(varValorVentaxItem[j], 10);

														//var1PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
														var var1PorcentajeValD1 = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
														var var1PorcentajeValD2 = oModel2.getProperty(texto + "/" + j +
															"/n5:TaxTotal/n5:TaxSubtotal/n5:TaxCategory/n4:Percent");
														var var1PorcentajeValD3 = oModel2.getProperty(texto + "/" + j +
															"/n1:TaxTotal/n1:TaxSubtotal/n1:TaxCategory/n2:Percent");
														var var1PorcentajeValD4 = oModel2.getProperty(texto + "/" + j +
															"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
														if (var1PorcentajeValD1.toString().trim() !== "") {
															varValorPorcentajeIGV[j] = var1PorcentajeValD1;
														} else if (var1PorcentajeValD2.toString().trim() !== "") {
															varValorPorcentajeIGV[j] = var1PorcentajeValD2;
														} else if (var1PorcentajeValD3.toString().trim() !== "") {
															varValorPorcentajeIGV[j] = var1PorcentajeValD3;
														} else if (var1PorcentajeValD4.toString().trim() !== "") {
															varValorPorcentajeIGV[j] = var1PorcentajeValD4;
														} else {
															varValorPorcentajeIGV[j] = "0.00";
														}

														/*var2PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
														
														if (var1PorcentajeVal.toString().trim() !== "") {
															varValorPorcentajeIGV[j] = var1PorcentajeVal;
														} else if (var2PorcentajeVal.toString().trim() !== "") {
															varValorPorcentajeIGV[j] = var2PorcentajeVal;
														} else {
															varValorPorcentajeIGV[j] = "0.00";
														}*/

														llaveDetalle.clistItemDetalleFacturaPosicion = varPosicion[j];
														llaveDetalle.clistItemDetalleFacturaEstado = "Sin Asignar";
														llaveDetalle.clistItemDetalleFacturaCodigo = varCodigo[j];
														llaveDetalle.clistItemDetalleFacturaDescripcion = varDescripcion[j].substring(0, 99);
														llaveDetalle.clistItemDetalleFacturaUniMedida = varUnidMedida[j];
														llaveDetalle.clistItemDetalleFacturaCantidad = parseFloat(varCantidad[j]).toFixed(2);
														llaveDetalle.clistItemDetalleFacturaAfectacionIGV = varAfectacionIGV[j];
														llaveDetalle.clistItemDetalleFacturaPreUnixItem = parseFloat(varPrecioUnitxItem[j]).toFixed(2); //MM-20241031-OBS
														llaveDetalle.clistItemDetalleFacturaPreVenxItem = varPrecioVentaxItem[j];
														llaveDetalle.clistItemDetalleFacturaTotIGVxItem = varTotalIGVxItem[j];
														llaveDetalle.clistItemDetalleFacturaValorVenxItem = parseFloat(varValorVentaxItem[j]).toFixed(2);
														llaveDetalle.clistItemDetalleFacturaTotal = "0";
														//var obValconIGV = parseFloat(varValorVentaxItem[j]) * 1.18;
														var obValconIGV = parseFloat(varValorVentaxItem[j]) * (parseFloat(varValorPorcentajeIGV[j], 10) / 100 + 1);
														llaveDetalle.clistItemDetalleFacturaValortotalNetoXItem = obValconIGV.toFixed(2);
														llaveDetalle.clistItemsOrdenCompra = [];

														vectorDetalleFactura.push(llaveDetalle);
													}

													oModel.setProperty("/listItemDetalleFactura", vectorDetalleFactura);

													// Resultados del Detalle de la Factura
													//var varTotalDescuentos = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
													var varTotalDescuentos = "";
													var varTotalDescuentos1 = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
													var varTotalDescuentos2 = oModel2.getProperty("/n5:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
													if (varTotalDescuentos1.toString().trim() !== "") {
														varTotalDescuentos = varTotalDescuentos1;
													} else if (varTotalDescuentos2.toString().trim() !== "") {
														varTotalDescuentos = varTotalDescuentos2;
													} else {
														varTotalDescuentos = "0.00";
													}

													//var varTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
													var varTotalIGV = "";
													var varTotalIGV1 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
													var varTotalIGV2 = oModel2.getProperty("/n5:TaxTotal/n4:TaxAmount");
													var varTotalIGV3 = oModel2.getProperty("/n1:TaxTotal/n2:TaxAmount");
													if (varTotalIGV1.toString().trim() !== "") {
														varTotalIGV = varTotalIGV1;
													} else if (varTotalIGV2.toString().trim() !== "") {
														varTotalIGV = varTotalIGV2;
													} else if (varTotalIGV3.toString().trim() !== "") {
														varTotalIGV = varTotalIGV3;
													} else {
														varTotalIGV = "0.00";
													}

													//var varImporteTotal = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
													var varImporteTotal = "";
													var varImporteTotal1 = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
													var varImporteTotal2 = oModel2.getProperty("/n5:LegalMonetaryTotal/n4:PayableAmount");
													var varImporteTotal3 = oModel2.getProperty("/n1:LegalMonetaryTotal/n2:PayableAmount");
													if (varImporteTotal1.toString().trim() !== "") {
														varImporteTotal = varImporteTotal1;
													} else if (varImporteTotal2.toString().trim() !== "") {
														varImporteTotal = varImporteTotal2;
													} else if (varImporteTotal3.toString().trim() !== "") {
														varImporteTotal = varImporteTotal3;
													} else {
														varImporteTotal = "0.00";
													}

													//var TotalIGV = oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/cbc:TaxAmount");

													var varSignSUNAT = oModel2.getProperty("/cac:Signature/cac:DigitalSignatureAttachment/cac:ExternalReference/cbc:URI"); //I@MM-01/03/2022-Ticket-2022-581
													this.oGlobalSignSUNAT = varSignSUNAT; //I@MM-01/03/2022-Ticket-2022-581

													//20201215
													var varBucleTaxSub = 0;
													var varConteoTaxSub = 0;
													if (textoVariableCodigo === "1") {

														while (varBucleTaxSub <= 4) {
															try {
																oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/" + varConteoTaxSub + "/cbc:TaxAmount");
																varConteoTaxSub++;
															} catch (error) { }
															varBucleTaxSub++;
														}

														var varPosicionTipoDeImpuesto = 0;
														var varOpceEncontrado = "N";
														for (var i = 0; i < varConteoTaxSub; i++) {
															var varTipoDeImpuesto = oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/" + i +
																"/cac:TaxCategory/cac:TaxScheme/cbc:Name");
															if (varTipoDeImpuesto === "IGV") {
																varPosicionTipoDeImpuesto = i;
																varOpceEncontrado = "S";
															}
														}

														var TotalIGV = "";
														if (varOpceEncontrado === "S") {
															TotalIGV = oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/" + varPosicionTipoDeImpuesto + "/cbc:TaxAmount");
														} else {
															TotalIGV = "0.00";
														}
													} else if (textoVariableCodigo === "2") {

														while (varBucleTaxSub <= 4) {
															try {
																oModel2.getProperty("/n5:TaxTotal/n5:TaxSubtotal/" + varConteoTaxSub + "/n4:TaxAmount");
																varConteoTaxSub++;
															} catch (error) { }
															varBucleTaxSub++;
														}

														var varPosicionTipoDeImpuesto = 0;
														var varOpceEncontrado = "N";
														for (var i = 0; i < varConteoTaxSub; i++) {
															var varTipoDeImpuesto = oModel2.getProperty("/n5:TaxTotal/n5:TaxSubtotal/" + i +
																"/n5:TaxCategory/n5:TaxScheme/n4:Name");
															if (varTipoDeImpuesto === "IGV") {
																varPosicionTipoDeImpuesto = i;
																varOpceEncontrado = "S";
															}
														}

														var TotalIGV = "";
														if (varOpceEncontrado === "S") {
															TotalIGV = oModel2.getProperty("/n5:TaxTotal/n5:TaxSubtotal/" + varPosicionTipoDeImpuesto + "/n4:TaxAmount");
														} else {
															TotalIGV = "0.00";
														}
													} else if (textoVariableCodigo === "3") {

														while (varBucleTaxSub <= 4) {
															try {
																oModel2.getProperty("/n1:TaxTotal/n1:TaxSubtotal/" + varConteoTaxSub + "/n2:TaxAmount");
																varConteoTaxSub++;
															} catch (error) { }
															varBucleTaxSub++;
														}

														var varPosicionTipoDeImpuesto = 0;
														var varOpceEncontrado = "N";
														for (var i = 0; i < varConteoTaxSub; i++) {
															var varTipoDeImpuesto = oModel2.getProperty("/n1:TaxTotal/n1:TaxSubtotal/" + i +
																"/n1:TaxCategory/n1:TaxScheme/n2:Name");
															if (varTipoDeImpuesto === "IGV") {
																varPosicionTipoDeImpuesto = i;
																varOpceEncontrado = "S";
															}
														}

														var TotalIGV = "";
														if (varOpceEncontrado === "S") {
															TotalIGV = oModel2.getProperty("/n1:TaxTotal/n1:TaxSubtotal/" + varPosicionTipoDeImpuesto + "/n2:TaxAmount");
														} else {
															TotalIGV = "0.00";
														}
													}
													//20201215

													var varTotatlSinIGV = parseFloat(varImporteTotal, 10) - parseFloat(TotalIGV, 10);

													this.getView().byId("idTotalDescuentos").setValue("     " + varTotalDescuentos);
													this.getView().byId("idTotalIGV").setValue("     " + varTotalIGV);
													this.getView().byId("idImporteTotal").setValue("     " + varImporteTotal);
													this.getView().byId("idImporteTotalIGV").setValue("     " + varTotatlSinIGV.toFixed(2));
													this.getView().byId("idValorReferencial").setValue("     " + ""); //I@MM-21/12/2021-Ticket-2021-999
													this.oGlobalCodMontoTotal = varImporteTotal; //I@MM-01/03/2022-Ticket-2022-581

													//I@MM-21/12/2021-Ticket-2021-999
													oModel.setProperty("/valGlobalImporteTotalIGV", varTotatlSinIGV.toFixed(2));
													var varImporteTotal2 = parseFloat(varImporteTotal, 10);
													oModel.setProperty("/valGlobalImporteTotalConIGV", varImporteTotal2.toFixed(2));
													/*var varSelecTipoCarga = this.getView().byId("idComboTipo").getSelectedItem().getKey();
													if (varSelecTipoCarga === "S") {
														console.log("H");
														var oVectorlistServValReferencial = oModel.getProperty("/tblServDetraccion");
														var oConteoMatServRef = 0;
														for (var i = 0; i < vectorDetalleFactura.length; i++) {
															for (var j = 0; j < oVectorlistServValReferencial.length; j++) {
																if (vectorDetalleFactura[i].clistItemDetalleFacturaCodigo === oVectorlistServValReferencial[j].DE_NUM_SERVICIO && 
																	oVectorlistServValReferencial[j].FLAG2 === "X") {
																	oConteoMatServRef++;
																}
															}
														}
	
														if (oConteoMatServRef > 0) {
															this.metDialogValorReferencial();
														}
													} else if (varSelecTipoCarga === "M") {
														console.log("S");
													}*/
													//D@MM-21/12/2021-Ticket-2021-999

													// Validar la Factura con la Orden de Compra

													sap.m.MessageToast.show("Se realizó la carga XML.");
													this.validarSunat();
													this.verificarAsignaciónPosFactura();

													// Validar Documentos Adjuntos
													var varTblTam = oModel.getProperty("/listTablaDocumentos").length;
													if (varTblTam === 0) {
														this.getView().byId("idValidacionDoc").setText(
															"Se requiere asignar todos los Documentos Sustentos de la factura.");
														this.getView().byId("idValidacionDoc").setType("Warning");
													}

													this.getView().byId("idAnadirDocSus").setEnabled(true);
													this.getView().byId("idAsignar").setEnabled(true);

												} else {
													sap.m.MessageToast.show("No se pudo realizar la carga de los items del XML.");
												}
											} else {
												var dialog = new sap.m.Dialog({
													//title: varRUCReceptor + " - " + usuarioRuc,
													title: "Error",
													type: "Message",
													state: "Error",
													content: new sap.m.Text({
														//text: "El número de RUC no corresponde con el del RUC de la empresa."
														text: "El número de RUC " + varRUCReceptor +
															" de la empresa que indica la factura no corresponde con el número de RUC " +
															usuarioRuc + " de la empresa elegida a facturar."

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
										///////////////////////////////////////////////////////////////////////////////
									} else {
										var dialogValDocUBL = new sap.m.Dialog({
											title: "Error factura",
											type: "Message",
											state: "Error",
											icon: "sap-icon://error",
											content: new sap.m.Text({
												text: "La versión UBL de la factura que intenta cargar " + varVersionUBLValidar +
													" no corresponde a la versión válida indicada por SUNAT (2.1)"
											}),
											beginButton: new sap.m.Button({
												text: "Aceptar",
												press: function () {
													dialogValDocUBL.close();
													dialogValDocUBL.destroy();
												}.bind(this)
											}),
											afterClose: function () {
												dialogValDocUBL.destroy();
											}
										});
										dialogValDocUBL.open();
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
				console.log(err);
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


		efectuarCargaFileXML3: function () { //MM-AJUSTES-20250603
			var oModel = this.getView().getModel("myParam");
			var usuarioLogin = oModel.getProperty("/usuarioLogin");
			var usuarioRuc = oModel.getProperty("/usuarioRuc");

			this.byId("idCodigoDetra2").setSelectedKey("NA");

			var file = sap.ui.getCore()._file;
			oModel.setProperty("/listOrdenCompraSelect", []);
			oModel.setProperty("/listItemDetalleFactura", []);
			oModel.setProperty("/listErrores", []);
			oModel.setProperty("/listTablaDocumentos", []);
			oModel.setProperty("/listSDocumentosSustentos", []); //20250925
			this.getView().setBusy(true);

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

							var varNumFacturaValid = "";
							var varNumFacturaValid1 = oModel2.getProperty("/cbc:ID");
							var varNumFacturaValid2 = oModel2.getProperty("/n2:ID");
							if (varNumFacturaValid1 !== "") {
								varNumFacturaValid = this.fun_completar_ceros(varNumFacturaValid1); //MM-AJUSTES-20250917
							} else if (varNumFacturaValid2 !== "") {
								varNumFacturaValid = this.fun_completar_ceros(varNumFacturaValid2); //MM-AJUSTES-20250917
							}
							var varVersionUBLValidar = "";
							var varVersionUBLValidar1 = oModel2.getProperty("/cbc:UBLVersionID");
							var varVersionUBLValidar2 = oModel2.getProperty("/n2:UBLVersionID");
							if (varVersionUBLValidar1 !== "") {
								varVersionUBLValidar = varVersionUBLValidar1;
							} else if (varVersionUBLValidar2 !== "") {
								varVersionUBLValidar = varVersionUBLValidar2;
							}

							//Begin I@MM-24/12/2021-Ticket-2021-525
							/*var varVersionFormaPagoValidar = "";
							var varVersionFormaPagoValidar1 = oModel2.getProperty("/cac:PaymentTerms/0/cbc:PaymentMeansID");
							var varVersionFormaPagoValidar2 = oModel2.getProperty("/cac:PaymentTerms/1/cbc:PaymentMeansID");
							console.log(varVersionFormaPagoValidar1);
							console.log(varVersionFormaPagoValidar2);
							if (varVersionFormaPagoValidar1 !== "" && varVersionFormaPagoValidar1 !== undefined) {
								varVersionFormaPagoValidar = varVersionFormaPagoValidar1;
							} else if (varVersionFormaPagoValidar2 !== "" && varVersionFormaPagoValidar2 !== undefined) {
								varVersionFormaPagoValidar = varVersionFormaPagoValidar2;
							}*/

							var varVersionFormaPagoValidar = "";
							this.varContador1 = 0;
							var varContador2 = 0;
							var varVersionFormaPagoValidar1 = "";
							while (this.varContador1 <= 5) {

								try {
									var varVersionFormaPagoValidar11 = oModel2.getProperty("/cac:PaymentTerms/" + varContador2 + "/cbc:ID");
									var varVersionFormaPagoValidar12 = oModel2.getProperty("/n1:PaymentTerms/" + varContador2 + "/n2:ID"); //OKOKOK2
									if (varVersionFormaPagoValidar11 !== "") {
										varVersionFormaPagoValidar1 = varVersionFormaPagoValidar11;
									} else if (varVersionFormaPagoValidar12 !== "") {
										varVersionFormaPagoValidar1 = varVersionFormaPagoValidar12;
									}
								} catch (error) {
									this.varContador1 = 6;
								}
								console.log(varVersionFormaPagoValidar1);

								if (varVersionFormaPagoValidar1 === "FormaPago" || varVersionFormaPagoValidar1 === "formaPago") {
									this.varContador1 = 6;
								}
								console.log(varVersionFormaPagoValidar1);
								this.varContador1++;
								varContador2++;
							}
							varVersionFormaPagoValidar = varVersionFormaPagoValidar1;
							console.log(varVersionFormaPagoValidar);
							//End I@MM-24/12/2021-Ticket-2021-525

							/*var matrixCodTipoDoc = [];
							var vectorCodTipoDoc = {};
							var tblmatrixCodsTipoDocTodos = oModel.getProperty("/tipoValeIngreso");
							oModel.setProperty("/tipoValeIngresoTotal", tblmatrixCodsTipoDocTodos);
							var varValidarCodTipoDoc = oModel2.getProperty("/cbc:InvoiceTypeCode");
							if(varValidarCodTipoDoc === "07"){
								
							}*/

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

								var varFecEmisionValidarFactura = "";
								var varFecEmisionValidarFactura1 = oModel2.getProperty("/cbc:IssueDate");
								var varFecEmisionValidarFactura2 = oModel2.getProperty("/n2:IssueDate");
								if (varFecEmisionValidarFactura1 !== "") {
									varFecEmisionValidarFactura = varFecEmisionValidarFactura1;
								} else if (varFecEmisionValidarFactura2 !== "") {
									varFecEmisionValidarFactura = varFecEmisionValidarFactura2;
								}

								varOpcionValidarFacturaFechaEmision = this.validarFacturaFechaEmision(varFecEmisionValidarFactura);
							} else {
								varOpcionValidarFacturaFechaEmision = "S";
							} */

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

									$.ajax({ //MM-AJUSTES-20250603
										type: "GET",
										cache: false,
										url: "/cpdb2/getValDoc.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&REF=" + varCodTipoDoc + "-" + varNumFacturaValid + "&USR=" + oModel.getProperty("/listTblOdataUsuarioPrincipal") + o_param_tipo_de_usuario,
										success: function (response) {

											if (response === "El documento aún no sido registrado.") { // quitar || lenghtV !== 0 20200304
												if (varVersionUBLValidar === "2.1") {
													///////////////////////////////////////////////////////////////////////////////
													var strCSV = evn.target.result; //string in CSV 
													var oModel2 = new sap.ui.model.xml.XMLModel();
													oModel2.setXML(strCSV);
													var sunatUsuario = oModel.getProperty("/sunatUsuario");
													var sunatContrasena = oModel.getProperty("/sunatContrasena");

													oModel.setProperty("/listItemCabeceraFactura", []);
													oModel.setProperty("/listItemDetalleFactura", []);
													var vectorCabeceraFactura = oModel.getProperty("/listItemCabeceraFactura");
													var vectorDetalleFactura = oModel.getProperty("/listItemDetalleFactura");

													// Cabecera de la Factura

													var varVersionUBL = "";
													var varVersionUBL1 = oModel2.getProperty("/cbc:UBLVersionID");
													var varVersionUBL2 = oModel2.getProperty("/n2:UBLVersionID");
													if (varVersionUBL1 !== "") {
														varVersionUBL = varVersionUBL1;
													} else if (varVersionUBL2 !== "") {
														varVersionUBL = varVersionUBL2;
													}

													var varNumFactura = "";
													var varNumFactura1 = oModel2.getProperty("/cbc:ID");
													var varNumFactura2 = oModel2.getProperty("/n2:ID");
													if (varNumFactura1 !== "") {
														varNumFactura = this.fun_completar_ceros(varNumFactura1); //MM-AJUSTES-20250917
													} else if (varNumFactura2 !== "") {
														varNumFactura = this.fun_completar_ceros(varNumFactura2); //MM-AJUSTES-20250917
													}

													var varFecEmision = "";
													var varFecEmision1 = oModel2.getProperty("/cbc:IssueDate");
													var varFecEmision2 = oModel2.getProperty("/n2:IssueDate");
													if (varFecEmision1 !== "") {
														varFecEmision = varFecEmision1;
													} else if (varFecEmision2 !== "") {
														varFecEmision = varFecEmision2;
													}

													var varDireccion = "";
													var varDireccion = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PhysicalLocation/cbc:Description");

													//var varEmiRazonSocial = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
													var varEmiRazonSocial = "";
													var varEmiRazonSocial1 = oModel2.getProperty(
														"/cac:AccountingSupplierParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
													var varEmiRazonSocial2 = oModel2.getProperty("/cac:Signature/cac:SignatoryParty/cac:PartyName/cbc:Name");
													var varEmiRazonSocial3 = oModel2.getProperty(
														"/cac:AccountingSupplierParty/n5:Party/n5:PartyLegalEntity/n4:RegistrationName");
													var varEmiRazonSocial4 = oModel2.getProperty(
														"/cac:AccountingSupplierParty/n1:Party/n1:PartyLegalEntity/n2:RegistrationName");
													if (varEmiRazonSocial1 !== "") {
														varEmiRazonSocial = varEmiRazonSocial1;
													} else if (varEmiRazonSocial2 !== "") {
														varEmiRazonSocial = varEmiRazonSocial2;
													} else if (varEmiRazonSocial3 !== "") {
														varEmiRazonSocial = varEmiRazonSocial3;
													} else if (varEmiRazonSocial4 !== "") {
														varEmiRazonSocial = varEmiRazonSocial4;
													}

													//var varNomComercial = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
													var varNomComercial = "";
													var varNomComercial1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyName/cbc:Name");
													var varNomComercial2 = oModel2.getProperty("/cac:AccountingSupplierParty/n5:Party/n5:PartyName/n4:Name");
													var varNomComercial3 = oModel2.getProperty("/cac:AccountingSupplierParty/n1:Party/n1:PartyName/n2:Name");
													if (varNomComercial1 !== "") {
														varNomComercial = varNomComercial1;
													} else if (varNomComercial2 !== "") {
														varNomComercial = varNomComercial2;
													} else if (varNomComercial3 !== "") {
														varNomComercial = varNomComercial3;
													}

													var varRUCEmisor = "";
													var rucEmisor1 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyTaxScheme/CompanyID");
													var rucEmisor2 = oModel2.getProperty("/cac:AccountingSupplierParty/cac:Party/cac:PartyIdentification/cbc:ID");
													var rucEmisor3 = oModel2.getProperty("/cac:AccountingSupplierParty/cbc:CustomerAssignedAccountID");
													var rucEmisor4 = oModel2.getProperty("/cac:AccountingSupplierParty/n1:Party/n1:PartyIdentification/n2:ID");
													if (rucEmisor1.toString().trim() !== "") {
														varRUCEmisor = rucEmisor1;
													} else if (rucEmisor2.toString().trim() !== "") {
														varRUCEmisor = rucEmisor2;
													} else if (rucEmisor3.toString().trim() !== "") {
														varRUCEmisor = rucEmisor3;
													} else if (rucEmisor4.toString().trim() !== "") {
														varRUCEmisor = rucEmisor4;
													} else {
														varRUCEmisor = "";
													}

													if (varRUCEmisor.trim().toString() === usuarioLogin.trim().toString()) {

														//var varCodTipoDoc = oModel2.getProperty("/cbc:InvoiceTypeCode");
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

														//Begin I@MM-01/03/2022-Ticket-2022-581
														var varDetraccValidar = "";
														this.varContadorDetracc1 = 0;
														var varContadorDetracc2 = 0;
														this.varContadorDetracc3 = 0;
														var varDetraccValidar1 = "";
														while (this.varContadorDetracc1 === 0 && this.varContadorDetracc3 <= 5) {
															try {
																varDetraccValidar1 = oModel2.getProperty("/cac:PaymentTerms/" + varContadorDetracc2 + "/cbc:PaymentPercent");
															} catch (error) {
																this.varContadorDetracc1 = 1;
															}

															console.log(varDetraccValidar1);

															if (this.varContadorDetracc3 === 5) {
																varDetraccValidar1 = "";
															}

															varContadorDetracc2++;
															this.varContadorDetracc3++;
														}
														oModel.setProperty("/varGlobalListDetraccValidar1", varDetraccValidar1);
														//End I@MM-01/03/2022-Ticket-2022-581

														//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentMeans/cbc:PaymentMeansCode");
														//var varCodTipoDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");
														var varCodTipoDetraccion = varDetraccValidar1;

														// DETRACCIÓN
														var varCodDetraccion = "";
														var varCodDetraccion = oModel2.getProperty("/cac:PaymentTerms/cbc:PaymentMeansID");

														if (varCodDetraccion !== "") {
															var varTamCodigoDetr = oModel.getProperty("/tblDetraccion").length;
															var varoDataDetracciones = oModel.getProperty("/tblDetraccion");
															for (var k = 0; k < varTamCodigoDetr; k++) {
																if (parseInt(varoDataDetracciones[k].NUMTP) === parseInt(varCodDetraccion, 10)) {
																	var comboDetra = this.getView().byId("idCodigoDetra2");
																	var firstItem = comboDetra.getItems()[k];
																	comboDetra.setSelectedItem(firstItem, true);
																}
															}
														} else {
															varCodDetraccion = "-----";
															var comboDetra = this.getView().byId("idCodigoDetra2");
															var firstItem = comboDetra.getItems()[0];
															comboDetra.setSelectedItem(firstItem, true);
														}

														// MAURO 20211014
														var oTblDetraccion = oModel.getProperty("/tblDetraccion");
														var oTblServDetraccion = oModel.getProperty("/tblServDetraccion");
														var oTblMatDetraccion = oModel.getProperty("/tblMatDetraccion");
														console.log(oTblDetraccion);
														console.log(oTblServDetraccion);
														console.log(oTblMatDetraccion);

														this.oGlobalCodTipoDetraccion = ""; // MAURO 20211014
														this.oGlobalCodMontoDetraccion = "0";
														//this.oGlobalCodTipoDetraccion = "17"; // MAURO 20211014
														for (var i = 0; i < oTblDetraccion.length; i++) {
															console.log(oTblDetraccion[i].NUMTP + " - " + varCodTipoDetraccion);
															if (oTblDetraccion[i].NUMTP === varCodTipoDetraccion) {
																this.oGlobalCodTipoDetraccion = varCodTipoDetraccion;
																//this.oGlobalCodMontoDetraccion = this.funObtenerIndMonto(varCodTipoDetraccion); //20220511
															}
														}

														console.log(this.oGlobalCodTipoDetraccion);
														if (this.oGlobalCodTipoDetraccion === "") {
															varCodTipoDetraccion = "";
														}
														console.log(varCodTipoDetraccion);
														// MAURO 20211014

														var varRUCReceptor = "";
														var rucReceptor1 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/CompanyID");
														var rucReceptor2 = oModel2.getProperty("/cac:AccountingCustomerParty/cac:Party/cac:PartyIdentification/cbc:ID");
														var rucReceptor3 = oModel2.getProperty("/cac:AccountingCustomerParty/cbc:CustomerAssignedAccountID");
														var rucReceptor4 = oModel2.getProperty("/n1:AccountingCustomerParty/n1:Party/n1:PartyIdentification/n2:ID");
														if (rucReceptor1.toString().trim() !== "") {
															varRUCReceptor = rucReceptor1;
														} else if (rucReceptor2.toString().trim() !== "") {
															varRUCReceptor = rucReceptor2;
														} else if (rucReceptor3.toString().trim() !== "") {
															varRUCReceptor = rucReceptor3;
														} else if (rucReceptor4.toString().trim() !== "") {
															varRUCReceptor = rucReceptor4;
														} else {
															varRUCReceptor = "";
														}

														if (varRUCReceptor === usuarioRuc) {

															var varRecRazonSocial = "";
															var recRazonSocial1 = oModel2.getProperty(
																"/cac:AccountingCustomerParty/cac:Party/cac:PartyTaxScheme/cbc:RegistrationName");
															var recRazonSocial2 = oModel2.getProperty(
																"/cac:AccountingCustomerParty/cac:Party/cac:PartyLegalEntity/cbc:RegistrationName");
															var recRazonSocial3 = oModel2.getProperty(
																"/n1:AccountingCustomerParty/n1:Party/n1:PartyLegalEntity/n2:RegistrationName");
															if (recRazonSocial1.toString().trim() !== "") {
																varRecRazonSocial = recRazonSocial1;
															} else if (recRazonSocial2.toString().trim() !== "") {
																varRecRazonSocial = recRazonSocial2;
															} else if (recRazonSocial3.toString().trim() !== "") {
																varRecRazonSocial = recRazonSocial3;
															} else {
																varRecRazonSocial = "";
															}

															//var varMoneda = oModel2.getProperty("/cbc:DocumentCurrencyCode");
															var varMoneda = "";
															var varMoneda1 = oModel2.getProperty("/cbc:DocumentCurrencyCode");
															var varMoneda2 = oModel2.getProperty("/n4:DocumentCurrencyCode");
															var varMoneda3 = oModel2.getProperty("/n2:DocumentCurrencyCode");
															if (varMoneda1 !== "") {
																varMoneda = varMoneda1;
															} else if (varMoneda2 !== "") {
																varMoneda = varMoneda2;
															} else if (varMoneda3 !== "") {
																varMoneda = varMoneda3;
															}

															//////////////////////////////////////////////////////////////////////////7
															//var varCabeTotalImporte = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
															var varCabeTotalImporte = "";
															var varCabeTotalImporte1 = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
															var varCabeTotalImporte2 = oModel2.getProperty("/n5:LegalMonetaryTotal/n4:PayableAmount");
															var varCabeTotalImporte3 = oModel2.getProperty("/n1:LegalMonetaryTotal/n2:PayableAmount");
															if (varCabeTotalImporte1 !== "") {
																varCabeTotalImporte = varCabeTotalImporte1;
															} else if (varCabeTotalImporte2 !== "") {
																varCabeTotalImporte = varCabeTotalImporte2;
															} else if (varCabeTotalImporte3 !== "") {
																varCabeTotalImporte = varCabeTotalImporte3;
															}

															//var varCabeTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
															var varCabeTotalIGV = "";
															var varCabeTotalIGV1 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
															var varCabeTotalIGV2 = oModel2.getProperty("/n5:TaxTotal/n4:TaxAmount");
															var varCabeTotalIGV3 = oModel2.getProperty("/n1:TaxTotal/n2:TaxAmount");
															if (varCabeTotalIGV1 !== "") {
																varCabeTotalIGV = varCabeTotalIGV1;
															} else if (varCabeTotalIGV2 !== "") {
																varCabeTotalIGV = varCabeTotalIGV2;
															} else if (varCabeTotalIGV3 !== "") {
																varCabeTotalIGV = varCabeTotalIGV3;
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

															if (new Date(varFecEmision + " 00:00:00")<=new Date(new Date().setDate(new Date().getDate() - 5))) {//
																var dialog = new sap.m.Dialog({
																	title: "Alerta",
																	type: "Message",
																	state: "Warning",
																	content: new sap.m.Text({
																		text: "La fecha de emisión que ingresaste  excede el límite permitido. Solo permitido comprobantes del 2026"
																	}),
																	beginButton: new sap.m.Button({
																		text: "OK",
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
																return;
															}else{
																oModel.setProperty("/pages/0/description", varNumFactura);
																oModel.setProperty("/listItemCabeceraFactura", vectorCabeceraFactura);
															}
															// Detalle de la Factura
															var cont = 1;
															var tamDetalleFactura = 0;
															var realizar = true;
															var texto = "";
															var textoVariable = "";
															var textoVariableCodigo = "";
															var InvoiceLine = oModel2.getProperty("/cac:InvoiceLine");
															var CreditNoteLine = oModel2.getProperty("/cac:CreditNoteLine");
															var InvoiceLine2 = oModel2.getProperty("/n5:InvoiceLine");
															var InvoiceLine3 = oModel2.getProperty("/n1:InvoiceLine");
															if (InvoiceLine.toString().trim() !== "") {
																texto = "/cac:InvoiceLine";
																textoVariable = "/cbc:InvoicedQuantity";
																textoVariableCodigo = "1";
															} else if (CreditNoteLine.toString().trim() !== "") {
																texto = "/cac:CreditNoteLine";
																textoVariable = "/cbc:CreditedQuantity";
																textoVariableCodigo = "1";
															} else if (InvoiceLine2.toString().trim() !== "") {
																texto = "/n5:InvoiceLine";
																textoVariable = "/n4:InvoicedQuantity";
																textoVariableCodigo = "2";
															} else if (InvoiceLine3.toString().trim() !== "") {
																texto = "/n1:InvoiceLine";
																textoVariable = "/n2:InvoicedQuantity";
																textoVariableCodigo = "3";
															} else {
																realizar = false;
															}

															if (realizar) {
																while (cont === 1) {
																	try {
																		if (textoVariableCodigo === "1") {
																			oModel2.getProperty(texto + "/" + tamDetalleFactura + "/cbc:ID");
																		} else if (textoVariableCodigo === "2") {
																			oModel2.getProperty(texto + "/" + tamDetalleFactura + "/n4:ID");
																		} else if (textoVariableCodigo === "3") {
																			oModel2.getProperty(texto + "/" + tamDetalleFactura + "/n2:ID");
																		}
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
																var valor3Codigo = "";
																var valor4Codigo = "";
																var descripcionTotal = "";
																var var1PorcentajeVal = "";
																var var2PorcentajeVal = "";
																for (var j = 0; j < tamDetalleFactura; j++) {
																	llaveDetalle = {};

																	//varPosicion[j] = oModel2.getProperty(texto + "/" + j + "/cbc:ID");
																	var varPosicionD = "";
																	var varPosicionD1 = oModel2.getProperty(texto + "/" + j + "/cbc:ID");
																	var varPosicionD2 = oModel2.getProperty(texto + "/" + j + "/n2:ID");
																	var varPosicionD3 = oModel2.getProperty(texto + "/" + j + "/n4:ID");
																	if (varPosicionD1 !== "") {
																		varPosicionD = varPosicionD1;
																	} else if (varPosicionD2 !== "") {
																		varPosicionD = varPosicionD2;
																	} else if (varPosicionD3 !== "") {
																		varPosicionD = varPosicionD3;
																	}
																	varPosicion[j] = varPosicionD;

																	valor1Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:SellersItemIdentification/cbc:ID");
																	valor2Codigo = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Value");
																	valor3Codigo = oModel2.getProperty(texto + "/" + j + "/n5:Item/n5:SellersItemIdentification/n4:ID");
																	valor4Codigo = oModel2.getProperty(texto + "/" + j + "/n1:Item/n1:SellersItemIdentification/n2:ID");
																	if (valor1Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor1Codigo;
																	} else if (valor2Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor2Codigo;
																	} else if (valor3Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor3Codigo;
																	} else if (valor4Codigo.toString().trim() !== "") {
																		varCodigo[j] = valor4Codigo;
																	} else {
																		varCodigo[j] = "";
																	}

																	//varDescripcion[j] = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
																	var varDescripcionD1 = oModel2.getProperty(texto + "/" + j + "/cac:Item/cbc:Description");
																	var varDescripcionD2 = oModel2.getProperty(texto + "/" + j + "/n5:Item/n4:Description");
																	var varDescripcionD3 = oModel2.getProperty(texto + "/" + j + "/n1:Item/n2:Description");
																	if (varDescripcionD1.toString().trim() !== "") {
																		varDescripcion[j] = varDescripcionD1;
																	} else if (varDescripcionD2.toString().trim() !== "") {
																		varDescripcion[j] = varDescripcionD2;
																	} else if (varDescripcionD3.toString().trim() !== "") {
																		varDescripcion[j] = varDescripcionD3;
																	} else {
																		varDescripcion[j] = "";
																	}

																	//descripcionTotal = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
																	var descripcionTotalD1 = oModel2.getProperty(texto + "/" + j + "/cac:Item/cac:AdditionalItemProperty/cbc:Name");
																	var descripcionTotalD2 = oModel2.getProperty(texto + "/" + j + "/n5:Item/cac:AdditionalItemProperty/cbc:Name");
																	if (descripcionTotalD1.toString().trim() !== "") {
																		descripcionTotal = descripcionTotalD1;
																	} else if (descripcionTotalD2.toString().trim() !== "") {
																		descripcionTotal = descripcionTotalD2;
																	} else {
																		descripcionTotal = "";
																	}

																	if (descripcionTotal.toString().trim() !== "") {
																		varDescripcion[j] = varDescripcion[j] + " - " + descripcionTotal;
																	}

																	varUnidMedida[j] = oModel2.getProperty(texto + "/" + j + textoVariable + "/@unitCode");

																	varCantidad[j] = oModel2.getProperty(texto + "/" + j + textoVariable);

																	//varAfectacionIGV[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
																	var varAfectacionIGVD1 = oModel2.getProperty(texto + "/" + j +
																		"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cac:TaxScheme/cbc:Name");
																	var varAfectacionIGVD2 = oModel2.getProperty(texto + "/" + j +
																		"/n5:TaxTotal/n5:TaxSubtotal/n5:TaxCategory/n5:TaxScheme/n4:Name");
																	var varAfectacionIGVD3 = oModel2.getProperty(texto + "/" + j +
																		"/n1:TaxTotal/n1:TaxSubtotal/n1:TaxCategory/n1:TaxScheme/n2:Name");
																	if (varAfectacionIGVD1.toString().trim() !== "") {
																		varAfectacionIGV[j] = varAfectacionIGVD1;
																	} else if (varAfectacionIGVD2.toString().trim() !== "") {
																		varAfectacionIGV[j] = varAfectacionIGVD2;
																	} else if (varAfectacionIGVD3.toString().trim() !== "") {
																		varAfectacionIGV[j] = varAfectacionIGVD3;
																	} else {
																		varAfectacionIGV[j] = "";
																	}

																	//varPrecioUnitxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
																	var varPrecioUnitxItemD1 = oModel2.getProperty(texto + "/" + j + "/cac:Price/cbc:PriceAmount");
																	var varPrecioUnitxItemD2 = oModel2.getProperty(texto + "/" + j + "/n5:Price/n4:PriceAmount");
																	var varPrecioUnitxItemD3 = oModel2.getProperty(texto + "/" + j + "/n1:Price/n2:PriceAmount");
																	if (varPrecioUnitxItemD1.toString().trim() !== "") {
																		varPrecioUnitxItem[j] = varPrecioUnitxItemD1;
																	} else if (varPrecioUnitxItemD2.toString().trim() !== "") {
																		varPrecioUnitxItem[j] = varPrecioUnitxItemD2;
																	} else if (varPrecioUnitxItemD3.toString().trim() !== "") {
																		varPrecioUnitxItem[j] = varPrecioUnitxItemD3;
																	} else {
																		varPrecioUnitxItem[j] = "";
																	}

																	//varPrecioVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
																	var varPrecioVentaxItemD1 = oModel2.getProperty(texto + "/" + j +
																		"/cac:PricingReference/cac:AlternativeConditionPrice/cbc:PriceAmount");
																	var varPrecioVentaxItemD2 = oModel2.getProperty(texto + "/" + j +
																		"/n5:PricingReference/n5:AlternativeConditionPrice/n4:PriceAmount");
																	var varPrecioVentaxItemD3 = oModel2.getProperty(texto + "/" + j +
																		"/n1:PricingReference/n1:AlternativeConditionPrice/n2:PriceAmount");
																	if (varPrecioVentaxItemD1.toString().trim() !== "") {
																		varPrecioVentaxItem[j] = varPrecioVentaxItemD1;
																	} else if (varPrecioVentaxItemD2.toString().trim() !== "") {
																		varPrecioVentaxItem[j] = varPrecioVentaxItemD2;
																	} else if (varPrecioVentaxItemD3.toString().trim() !== "") {
																		varPrecioVentaxItem[j] = varPrecioVentaxItemD3;
																	} else {
																		varPrecioVentaxItem[j] = "";
																	}

																	//varTotalIGVxItem[j] = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
																	var varTotalIGVxItemD1 = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cbc:TaxAmount");
																	var varTotalIGVxItemD2 = oModel2.getProperty(texto + "/" + j + "/n5:TaxTotal/n4:TaxAmount");
																	var varTotalIGVxItemD3 = oModel2.getProperty(texto + "/" + j + "/n1:TaxTotal/n2:TaxAmount");
																	if (varTotalIGVxItemD1.toString().trim() !== "") {
																		varTotalIGVxItem[j] = varTotalIGVxItemD1;
																	} else if (varTotalIGVxItemD2.toString().trim() !== "") {
																		varTotalIGVxItem[j] = varTotalIGVxItemD2;
																	} else if (varTotalIGVxItemD3.toString().trim() !== "") {
																		varTotalIGVxItem[j] = varTotalIGVxItemD3;
																	} else {
																		varTotalIGVxItem[j] = "";
																	}

																	//varValorVentaxItem[j] = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
																	var varValorVentaxItemD1 = oModel2.getProperty(texto + "/" + j + "/cbc:LineExtensionAmount");
																	var varValorVentaxItemD2 = oModel2.getProperty(texto + "/" + j + "/n2:LineExtensionAmount");
																	if (varValorVentaxItemD1.toString().trim() !== "") {
																		varValorVentaxItem[j] = varValorVentaxItemD1;
																	} else if (varValorVentaxItemD2.toString().trim() !== "") {
																		varValorVentaxItem[j] = varValorVentaxItemD2;
																	} else {
																		varValorVentaxItem[j] = "";
																	}

																	//if (parseFloat(varPrecioUnitxItem[j], 10) > parseFloat(varPrecioVentaxItem[j], 10)) { //MM-20241031-OBS
																	varPrecioUnitxItem[j] = parseFloat(varValorVentaxItem[j], 10) / parseFloat(varCantidad[j], 10);
																	//}

																	varValortotalNetoXItem[j] = parseFloat(varTotalIGVxItem[j], 10) + parseFloat(varValorVentaxItem[j], 10);

																	//var1PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
																	var var1PorcentajeValD1 = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cbc:Percent");
																	var var1PorcentajeValD2 = oModel2.getProperty(texto + "/" + j +
																		"/n5:TaxTotal/n5:TaxSubtotal/n5:TaxCategory/n4:Percent");
																	var var1PorcentajeValD3 = oModel2.getProperty(texto + "/" + j +
																		"/n1:TaxTotal/n1:TaxSubtotal/n1:TaxCategory/n2:Percent");
																	var var1PorcentajeValD4 = oModel2.getProperty(texto + "/" + j +
																		"/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
																	if (var1PorcentajeValD1.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var1PorcentajeValD1;
																	} else if (var1PorcentajeValD2.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var1PorcentajeValD2;
																	} else if (var1PorcentajeValD3.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var1PorcentajeValD3;
																	} else if (var1PorcentajeValD4.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var1PorcentajeValD4;
																	} else {
																		varValorPorcentajeIGV[j] = "0.00";
																	}

																	/*var2PorcentajeVal = oModel2.getProperty(texto + "/" + j + "/cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory/cbc:Percent");
																	
																	if (var1PorcentajeVal.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var1PorcentajeVal;
																	} else if (var2PorcentajeVal.toString().trim() !== "") {
																		varValorPorcentajeIGV[j] = var2PorcentajeVal;
																	} else {
																		varValorPorcentajeIGV[j] = "0.00";
																	}*/

																	llaveDetalle.clistItemDetalleFacturaPosicion = varPosicion[j];
																	llaveDetalle.clistItemDetalleFacturaEstado = "Sin Asignar";
																	llaveDetalle.clistItemDetalleFacturaCodigo = varCodigo[j];
																	llaveDetalle.clistItemDetalleFacturaDescripcion = varDescripcion[j].substring(0, 99);
																	llaveDetalle.clistItemDetalleFacturaUniMedida = varUnidMedida[j];
																	llaveDetalle.clistItemDetalleFacturaCantidad = parseFloat(varCantidad[j]).toFixed(2);
																	llaveDetalle.clistItemDetalleFacturaAfectacionIGV = varAfectacionIGV[j];
																	llaveDetalle.clistItemDetalleFacturaPreUnixItem = parseFloat(varPrecioUnitxItem[j]).toFixed(2); //MM-20241031-OBS
																	llaveDetalle.clistItemDetalleFacturaPreVenxItem = varPrecioVentaxItem[j];
																	llaveDetalle.clistItemDetalleFacturaTotIGVxItem = varTotalIGVxItem[j];
																	llaveDetalle.clistItemDetalleFacturaValorVenxItem = parseFloat(varValorVentaxItem[j]).toFixed(2);
																	llaveDetalle.clistItemDetalleFacturaTotal = "0";
																	//var obValconIGV = parseFloat(varValorVentaxItem[j]) * 1.18;
																	var obValconIGV = parseFloat(varValorVentaxItem[j]) * (parseFloat(varValorPorcentajeIGV[j], 10) / 100 + 1);
																	llaveDetalle.clistItemDetalleFacturaValortotalNetoXItem = obValconIGV.toFixed(2);
																	llaveDetalle.clistItemsOrdenCompra = [];

																	vectorDetalleFactura.push(llaveDetalle);
																}

																oModel.setProperty("/listItemDetalleFactura", vectorDetalleFactura);

																// Resultados del Detalle de la Factura
																//var varTotalDescuentos = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
																var varTotalDescuentos = "";
																var varTotalDescuentos1 = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
																var varTotalDescuentos2 = oModel2.getProperty("/n5:LegalMonetaryTotal/cbc:AllowanceTotalAmount");
																if (varTotalDescuentos1.toString().trim() !== "") {
																	varTotalDescuentos = varTotalDescuentos1;
																} else if (varTotalDescuentos2.toString().trim() !== "") {
																	varTotalDescuentos = varTotalDescuentos2;
																} else {
																	varTotalDescuentos = "0.00";
																}

																//var varTotalIGV = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
																var varTotalIGV = "";
																var varTotalIGV1 = oModel2.getProperty("/cac:TaxTotal/cbc:TaxAmount");
																var varTotalIGV2 = oModel2.getProperty("/n5:TaxTotal/n4:TaxAmount");
																var varTotalIGV3 = oModel2.getProperty("/n1:TaxTotal/n2:TaxAmount");
																if (varTotalIGV1.toString().trim() !== "") {
																	varTotalIGV = varTotalIGV1;
																} else if (varTotalIGV2.toString().trim() !== "") {
																	varTotalIGV = varTotalIGV2;
																} else if (varTotalIGV3.toString().trim() !== "") {
																	varTotalIGV = varTotalIGV3;
																} else {
																	varTotalIGV = "0.00";
																}

																//var varImporteTotal = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
																var varImporteTotal = "";
																var varImporteTotal1 = oModel2.getProperty("/cac:LegalMonetaryTotal/cbc:PayableAmount");
																var varImporteTotal2 = oModel2.getProperty("/n5:LegalMonetaryTotal/n4:PayableAmount");
																var varImporteTotal3 = oModel2.getProperty("/n1:LegalMonetaryTotal/n2:PayableAmount");
																if (varImporteTotal1.toString().trim() !== "") {
																	varImporteTotal = varImporteTotal1;
																} else if (varImporteTotal2.toString().trim() !== "") {
																	varImporteTotal = varImporteTotal2;
																} else if (varImporteTotal3.toString().trim() !== "") {
																	varImporteTotal = varImporteTotal3;
																} else {
																	varImporteTotal = "0.00";
																}

																//var TotalIGV = oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/cbc:TaxAmount");

																var varSignSUNAT = oModel2.getProperty("/cac:Signature/cac:DigitalSignatureAttachment/cac:ExternalReference/cbc:URI"); //I@MM-01/03/2022-Ticket-2022-581
																this.oGlobalSignSUNAT = varSignSUNAT; //I@MM-01/03/2022-Ticket-2022-581

																//20201215
																var varBucleTaxSub = 0;
																var varConteoTaxSub = 0;
																if (textoVariableCodigo === "1") {

																	while (varBucleTaxSub <= 4) {
																		try {
																			oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/" + varConteoTaxSub + "/cbc:TaxAmount");
																			varConteoTaxSub++;
																		} catch (error) { }
																		varBucleTaxSub++;
																	}

																	var varPosicionTipoDeImpuesto = 0;
																	var varOpceEncontrado = "N";
																	for (var i = 0; i < varConteoTaxSub; i++) {
																		var varTipoDeImpuesto = oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/" + i +
																			"/cac:TaxCategory/cac:TaxScheme/cbc:Name");
																		if (varTipoDeImpuesto === "IGV") {
																			varPosicionTipoDeImpuesto = i;
																			varOpceEncontrado = "S";
																		}
																	}

																	var TotalIGV = "";
																	if (varOpceEncontrado === "S") {
																		TotalIGV = oModel2.getProperty("/cac:TaxTotal/cac:TaxSubtotal/" + varPosicionTipoDeImpuesto + "/cbc:TaxAmount");
																	} else {
																		TotalIGV = "0.00";
																	}
																} else if (textoVariableCodigo === "2") {

																	while (varBucleTaxSub <= 4) {
																		try {
																			oModel2.getProperty("/n5:TaxTotal/n5:TaxSubtotal/" + varConteoTaxSub + "/n4:TaxAmount");
																			varConteoTaxSub++;
																		} catch (error) { }
																		varBucleTaxSub++;
																	}

																	var varPosicionTipoDeImpuesto = 0;
																	var varOpceEncontrado = "N";
																	for (var i = 0; i < varConteoTaxSub; i++) {
																		var varTipoDeImpuesto = oModel2.getProperty("/n5:TaxTotal/n5:TaxSubtotal/" + i +
																			"/n5:TaxCategory/n5:TaxScheme/n4:Name");
																		if (varTipoDeImpuesto === "IGV") {
																			varPosicionTipoDeImpuesto = i;
																			varOpceEncontrado = "S";
																		}
																	}

																	var TotalIGV = "";
																	if (varOpceEncontrado === "S") {
																		TotalIGV = oModel2.getProperty("/n5:TaxTotal/n5:TaxSubtotal/" + varPosicionTipoDeImpuesto + "/n4:TaxAmount");
																	} else {
																		TotalIGV = "0.00";
																	}
																} else if (textoVariableCodigo === "3") {

																	while (varBucleTaxSub <= 4) {
																		try {
																			oModel2.getProperty("/n1:TaxTotal/n1:TaxSubtotal/" + varConteoTaxSub + "/n2:TaxAmount");
																			varConteoTaxSub++;
																		} catch (error) { }
																		varBucleTaxSub++;
																	}

																	var varPosicionTipoDeImpuesto = 0;
																	var varOpceEncontrado = "N";
																	for (var i = 0; i < varConteoTaxSub; i++) {
																		var varTipoDeImpuesto = oModel2.getProperty("/n1:TaxTotal/n1:TaxSubtotal/" + i +
																			"/n1:TaxCategory/n1:TaxScheme/n2:Name");
																		if (varTipoDeImpuesto === "IGV") {
																			varPosicionTipoDeImpuesto = i;
																			varOpceEncontrado = "S";
																		}
																	}

																	var TotalIGV = "";
																	if (varOpceEncontrado === "S") {
																		TotalIGV = oModel2.getProperty("/n1:TaxTotal/n1:TaxSubtotal/" + varPosicionTipoDeImpuesto + "/n2:TaxAmount");
																	} else {
																		TotalIGV = "0.00";
																	}
																}
																//20201215

																var varTotatlSinIGV = parseFloat(varImporteTotal, 10) - parseFloat(TotalIGV, 10);

																this.getView().byId("idTotalDescuentos").setValue("     " + varTotalDescuentos);
																this.getView().byId("idTotalIGV").setValue("     " + varTotalIGV);
																this.getView().byId("idImporteTotal").setValue("     " + varImporteTotal);
																this.getView().byId("idImporteTotalIGV").setValue("     " + varTotatlSinIGV.toFixed(2));
																this.getView().byId("idValorReferencial").setValue("     " + ""); //I@MM-21/12/2021-Ticket-2021-999
																this.oGlobalCodMontoTotal = varImporteTotal; //I@MM-01/03/2022-Ticket-2022-581

																//I@MM-21/12/2021-Ticket-2021-999
																oModel.setProperty("/valGlobalImporteTotalIGV", varTotatlSinIGV.toFixed(2));
																var varImporteTotal2 = parseFloat(varImporteTotal, 10);
																oModel.setProperty("/valGlobalImporteTotalConIGV", varImporteTotal2.toFixed(2));
																/*var varSelecTipoCarga = this.getView().byId("idComboTipo").getSelectedItem().getKey();
																if (varSelecTipoCarga === "S") {
																	console.log("H");
																	var oVectorlistServValReferencial = oModel.getProperty("/tblServDetraccion");
																	var oConteoMatServRef = 0;
																	for (var i = 0; i < vectorDetalleFactura.length; i++) {
																		for (var j = 0; j < oVectorlistServValReferencial.length; j++) {
																			if (vectorDetalleFactura[i].clistItemDetalleFacturaCodigo === oVectorlistServValReferencial[j].DE_NUM_SERVICIO && 
																				oVectorlistServValReferencial[j].FLAG2 === "X") {
																				oConteoMatServRef++;
																			}
																		}
																	}
		
																	if (oConteoMatServRef > 0) {
																		this.metDialogValorReferencial();
																	}
																} else if (varSelecTipoCarga === "M") {
																	console.log("S");
																}*/
																//D@MM-21/12/2021-Ticket-2021-999

																// Validar la Factura con la Orden de Compra

																sap.m.MessageToast.show("Se realizó la carga XML.");
																this.validarSunat();
																this.verificarAsignaciónPosFactura();

																// Validar Documentos Adjuntos
																var varTblTam = oModel.getProperty("/listTablaDocumentos").length;
																if (varTblTam === 0) {
																	this.getView().byId("idValidacionDoc").setText(
																		"Se requiere asignar todos los Documentos Sustentos de la factura.");
																	this.getView().byId("idValidacionDoc").setType("Warning");
																}

																this.getView().byId("idAnadirDocSus").setEnabled(true);
																this.getView().byId("idAsignar").setEnabled(true);

															} else {
																sap.m.MessageToast.show("No se pudo realizar la carga de los items del XML.");
															}
														} else {
															var dialog = new sap.m.Dialog({
																//title: varRUCReceptor + " - " + usuarioRuc,
																title: "Error",
																type: "Message",
																state: "Error",
																content: new sap.m.Text({
																	//text: "El número de RUC no corresponde con el del RUC de la empresa."
																	text: "El número de RUC " + varRUCReceptor +
																		" de la empresa que indica la factura no corresponde con el número de RUC " +
																		usuarioRuc + " de la empresa elegida a facturar."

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
													///////////////////////////////////////////////////////////////////////////////
												} else {
													var dialogValDocUBL = new sap.m.Dialog({
														title: "Error factura",
														type: "Message",
														state: "Error",
														icon: "sap-icon://error",
														content: new sap.m.Text({
															text: "La versión UBL de la factura que intenta cargar " + varVersionUBLValidar +
																" no corresponde a la versión válida indicada por SUNAT (2.1)"
														}),
														beginButton: new sap.m.Button({
															text: "Aceptar",
															press: function () {
																dialogValDocUBL.close();
																dialogValDocUBL.destroy();
															}.bind(this)
														}),
														afterClose: function () {
															dialogValDocUBL.destroy();
														}
													});
													dialogValDocUBL.open();
												}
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
														}.bind(this)
													}),
													afterClose: function () {
														dialogValDocIns.destroy();
													}
												});
												dialogValDocIns.open();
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
				console.log(err);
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

		//Begin I@MM-21/12/2021-Ticket-2021-999
		metDialogValorReferencial: function () {

			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);

			//var varValorImporteTotalIGV = oModel.getProperty("/valGlobalImporteTotalIGV");
			var varValorImporteTotalConIGV = oModel.getProperty("/valGlobalImporteTotalConIGV");

			var dialogMensaje = new sap.m.Dialog({
				draggable: true,
				resizable: true,
				contentWidth: "370px",
				title: "Mensaje de confirmación",
				content: [
					new sap.m.Label({
						text: "¿Desea actualizar el valor referencial?",
						wrapping: true,
						design: "Bold",
						width: "100%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Input("idValorReferencial2", {
						value: varValorImporteTotalConIGV,
						placeholder: "Ingrese valor referencial",
						width: "100%",
						editable: true
					})
				],
				state: "Warning",
				type: "Message",
				beginButton: new sap.m.Button({
					press: function () {

						var varValor1 = parseFloat(varValorImporteTotalConIGV.trim(), 10).toFixed(2);
						var varValor2 = parseFloat(sap.ui.getCore().byId("idValorReferencial2").getValue().trim(), 10).toFixed(2);
						console.log(varValor1 + " > " + varValor2);
						if (varValor2 === "" || varValor2 === undefined || varValor2 === NaN || varValor2 === "NaN") {
							varValor2 = "";
						}

						varValor1 = parseFloat(varValor1);
						varValor2 = parseFloat(varValor2);
						console.log(varValor1);
						console.log(varValor2);
						if (varValor1 > varValor2) {
							var dialogA = new sap.m.Dialog({
								title: "Mensaje de advertencia",
								type: "Message",
								state: "Warning",
								content: new sap.m.Text({
									text: "El valor importe con IGV es mayor que el valor referencial."
								}),
								beginButton: new sap.m.Button({
									text: "OK",
									type: "Accept",
									press: function () {
										this.getView().byId("idValorReferencial").setValue("     " + varValor1);

										dialogA.close();
									}.bind(this)
								}),
								afterClose: function (response) {
									dialogA.destroy();
								}.bind(this)

							});
							dialogA.open();
						} else {
							this.getView().byId("idValorReferencial").setValue("     " + varValor2);
						}

						dialogMensaje.close();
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
		},

		btnUdpLabelValorReferencial: function () {

			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);

			//var varValorImporteTotalIGV = this.getView().byId("idImporteTotalIGV").getValue().trim();
			var varValorImporteTotalConIGV = this.getView().byId("idImporteTotal").getValue().trim();
			var varValorReferencial = this.getView().byId("idValorReferencial").getValue().trim();

			var dialogMensaje = new sap.m.Dialog({
				draggable: true,
				resizable: true,
				contentWidth: "370px",
				title: "Mensaje de confirmación",
				content: [
					new sap.m.Label({
						text: "¿Desea actualizar el valor referencial?",
						wrapping: true,
						design: "Bold",
						width: "100%"
					}),
					new sap.m.Label({
						text: "",
						width: "100%"
					}),
					new sap.m.Input("idValorReferencial2", {
						value: varValorReferencial,
						placeholder: "Ingrese valor referencial",
						width: "100%",
						editable: true
					})
				],
				state: "Warning",
				type: "Message",
				beginButton: new sap.m.Button({
					press: function () {

						var varValor1 = parseFloat(varValorImporteTotalConIGV, 10).toFixed(2);
						var varValor2 = parseFloat(sap.ui.getCore().byId("idValorReferencial2").getValue().trim(), 10).toFixed(2);
						console.log(varValor1 + " > " + varValor2);

						varValor1 = parseFloat(varValor1);
						varValor2 = parseFloat(varValor2);
						console.log(varValor1);
						console.log(varValor2);
						if (varValor1 > varValor2) {
							var dialogA = new sap.m.Dialog({
								title: "Mensaje de advertencia",
								type: "Message",
								state: "Warning",
								content: new sap.m.Text({
									text: "El valor importe con IGV es mayor que el valor referencial."
								}),
								beginButton: new sap.m.Button({
									text: "OK",
									type: "Accept",
									press: function () {
										this.getView().byId("idValorReferencial").setValue("     " + varValor1);

										dialogA.close();
									}.bind(this)
								}),
								afterClose: function (response) {
									dialogA.destroy();
								}.bind(this)

							});
							dialogA.open();
						} else {
							this.getView().byId("idValorReferencial").setValue("     " + varValor2);
						}

						dialogMensaje.close();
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
		},
		//End I@MM-21/12/2021-Ticket-2021-999

		limpiarPantalla: function () {
			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);

			this.getView().byId("idTotalDescuentos").setValue("     ");
			this.getView().byId("idTotalIGV").setValue("     ");
			this.getView().byId("idImporteTotal").setValue("     ");

			this.getView().byId("idValidacionFacySunat1").setText("Estado del comprobante a la fecha de la consulta : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat1").setType("Information");
			this.getView().byId("idValidacionFacySunat2").setText("Estado del contribuyente a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat2").setType("Information");
			this.getView().byId("idValidacionFacySunat3").setText("Condición de domicilio a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat3").setType("Information");
			this.getView().byId("idValidacionFacySunat4").setText("Estado de la validación de la firma del comprobante : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat4").setType("Information");
			// Iniciar Cabecera de la factura XML
			oModel.setProperty("/listItemCabeceraFactura", []);
			oModel.setProperty("/listDocAdjuntarFac", []); //GM26102021
			oModel.setProperty("/listItemFacturas", []); //GM26102021
			oModel.setProperty("/listItemFacturasxeliminar", []); //gm03112021
			oModel.setProperty("/listItemFacturaPosicion", []); //GM26102021
			oModel.setProperty("/listItemFacturaPosicionxeliminar", []); //gm03112021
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

			//this.getView().byId("idXML").setValue("");
			this.getView().byId("idFacturar").setEnabled(false);
			this.getView().byId("idAnadirDocSus").setEnabled(false);
			this.getView().byId("idAsignar").setEnabled(false);
			this.getView().byId("idValidacionFacAsig").setText("Sin items a asignar");
			this.getView().byId("idValidacionFacAsig").setType("Information");
			this.getView().byId("idValidacionDoc").setText("Sin Documentos Sustentos a asignar");
			this.getView().byId("idValidacionDoc").setType("Information");
			this.getView().byId("idValidacionDeta").setText("Sin detracción a validar."); // MAURO 20211014
			this.getView().byId("idValidacionDeta").setType("Information"); // MAURO 20211014
			this.getView().byId("idErrores").setVisible(false);
			var varUsuario = oModel.getProperty("/usuarioLogin");
			var varRUC = oModel.getProperty("/usuarioRuc");
			var filterOrdenCompra = [];
			var filter;
			filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
			filterOrdenCompra.push(filter);
			filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, this.varRucDeLaEmpresa);
			filterOrdenCompra.push(filter);
			//var url = "/odatabnv/odata2.svc/";
			var url = "" + this.varTableURL + "/";
			var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
			//oModelJson.read("/T_OC_DETs?$format=json", {
			/*oModelJson.read("/" + this.varTableT_OC_DET + "?$format=json", {
				filters: filterOrdenCompra,*/

			// PARAMETRO SOLO PARA ADMIN
			let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
			let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

			$.ajax({ //MM-AJUSTES-20250603
				type: "GET",
				cache: false,
				url: "/cpdb2/getIng.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&EST=" + o_param_tipo_de_usuario,
				success: function (response) {
					const data = JSON.parse(response).T_ING_DET;
					console.log(data);

					let o_vector = [];
					let o_llave = {};
					data.forEach(reg => {
						o_llave = {};
						o_llave.ALMACEN = reg.ALM_MAT;
						o_llave.CENTROS = "";
						o_llave.CENTROV = "";
						o_llave.COMPRADORS = "";
						o_llave.COMPRADORV = "";
						o_llave.DE_ANO = reg.DOC_ING_ANO;
						o_llave.DE_CANTIDAD = reg.CANT_ITEM;
						o_llave.DE_CANTIDAD_A_FACTURAR = reg.CANT_ITEM_PEND;
						o_llave.DE_COD_EMPRESA = "";
						o_llave.DE_CONDICION = "";
						o_llave.DE_DESCRIPCION = reg.DESC_ITEM;
						o_llave.DE_DIRECCION = "";
						o_llave.DE_DOC_MATERIAL = "";
						o_llave.DE_ESTADO = "";
						o_llave.DE_FACTURA = "";
						o_llave.DE_FEC_ACEPTACION = "";
						o_llave.DE_FEC_CONTABILIZACION = "";
						o_llave.DE_FEC_REGISTRO = reg.FEC_ING;
						o_llave.DE_FLAC = reg.EST_ING;
						o_llave.DE_GUIA_REMISION = reg.REF_ING;
						o_llave.DE_HOJA_ENTRADA = "";
						o_llave.DE_IGV = "";
						o_llave.DE_LIBERADO = "";
						o_llave.DE_MONEDA = reg.MON_ITEM;
						o_llave.DE_NUMERO_ORDEN = reg.OC_ING;
						o_llave.DE_NUM_ACEPTACION = "";
						o_llave.DE_NUM_ARTICULO = "";
						o_llave.DE_NUM_DOC_SAP = "";
						o_llave.DE_NUM_FACTURA = "";
						o_llave.DE_NUM_MATERIAL = "";
						o_llave.DE_NUM_SERVICIO = "";
						o_llave.DE_PEDIDO = "";
						o_llave.DE_POSICION = reg.OC_ING_POS;
						o_llave.DE_POS_DOC_MATERIAL = reg.POS_ING;
						o_llave.DE_PRECIO = "";
						o_llave.DE_SITUACION1 = "";
						o_llave.DE_SITUACION2 = "";
						o_llave.DE_SUBTOTAL = "";
						o_llave.DE_TIPO = reg.TIPO_DOC_ING;
						o_llave.DE_TOTAL = reg.IMP_ITEM;
						o_llave.DE_UND_MEDIDA = reg.UN_ITEM;
						o_llave.DOC_PROVEEDOR = "";
						o_llave.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD);
						o_llave.LOTE = reg.LOTE_MAT;
						o_llave.NON_CENTRO = "";
						o_llave.NOTA_RECEPCION = "";
						o_llave.NROSOLICITU = "";
						o_llave.NRO_CONTRATO = "";
						o_llave.RECEPTOR = "";
						o_llave.REFERENCIA = "";
						o_llave.SOLICITUDS = "";
						o_llave.UBICACION = "";
						o_llave.USUARIO = "";
						o_llave.US_RUC = reg.NIF_EMP_USR;
						o_llave.COD_ITEM = reg.COD_ITEM;
						o_llave.DESC_UN_ITEM = reg.DESC_UN_ITEM;
						o_llave.POS_REQ_OC = reg.POS_REQ_OC;
						o_llave.REF_ING = reg.REF_ING;
						o_llave.REQ_OC = reg.REQ_OC;
						o_llave.UN_ITEM_PEND = reg.UN_ITEM_PEND;
						o_llave.DOC_ING = reg.DOC_ING;
						o_llave.HES_ING = reg.HES_ING; //MM-AJUSTES-20250917
						o_llave.selectItem = false;
						o_vector.push(o_llave);
					});
					console.log(o_vector);
					oModel.setProperty("/listaValesIngreso", o_vector);
					this.getView().setBusy(false);

				}.bind(this),
				error: function (oError) {
					this.getView().setBusy(false);
					oModel.setProperty("/listaValesIngreso", []);
					MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (001)");
				}.bind(this)
			});

			var comboTipo = this.getView().byId("idComboTipo");
			comboTipo.getBinding("items").refresh(true);
			var firstItem = comboTipo.getItems()[0];
			comboTipo.setSelectedItem(firstItem, true);
			this.getView().byId("idComboTipo").setValueState("None");

			var oCodFinalDetraccion = "N.A.";
			console.log(oCodFinalDetraccion);

			var oDesFinalDetraccion = "No válido";
			console.log(oDesFinalDetraccion);

			// MAURO 20211014
		},

		limpiarPantalla2: function () { // MAURO 20211014
			var oView = this.getView();
			var oModel = oView.getModel("myParam");
			oView.setModel(oModel);

			this.getView().byId("idTotalDescuentos").setValue("     ");
			this.getView().byId("idTotalIGV").setValue("     ");
			this.getView().byId("idImporteTotal").setValue("     ");

			this.getView().byId("idValidacionFacySunat1").setText("Estado del comprobante a la fecha de la consulta : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat1").setType("Information");
			this.getView().byId("idValidacionFacySunat2").setText("Estado del contribuyente a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat2").setType("Information");
			this.getView().byId("idValidacionFacySunat3").setText("Condición de domicilio a la fecha de emisión : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat3").setType("Information");
			this.getView().byId("idValidacionFacySunat4").setText("Estado de la validación de la firma del comprobante : SIN ASIGNAR.");
			this.getView().byId("idValidacionFacySunat4").setType("Information");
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

			//this.getView().byId("idXML").setValue("");
			this.getView().byId("idFacturar").setEnabled(false);
			this.getView().byId("idAnadirDocSus").setEnabled(false);
			this.getView().byId("idAsignar").setEnabled(false);
			this.getView().byId("idValidacionFacAsig").setText("Sin items a asignar");
			this.getView().byId("idValidacionFacAsig").setType("Information");
			this.getView().byId("idValidacionDoc").setText("Sin Documentos Sustentos a asignar");
			this.getView().byId("idValidacionDoc").setType("Information");
			this.getView().byId("idValidacionDeta").setText("Sin detracción a validar."); // MAURO 20211014
			this.getView().byId("idValidacionDeta").setType("Information"); // MAURO 20211014
			this.getView().byId("idErrores").setVisible(false);
			var varUsuario = oModel.getProperty("/usuarioLogin");
			var varRUC = oModel.getProperty("/usuarioRuc");
			var filterOrdenCompra = [];
			var filter;
			filter = new sap.ui.model.Filter("US_RUC", sap.ui.model.FilterOperator.EQ, varUsuario);
			filterOrdenCompra.push(filter);
			filter = new sap.ui.model.Filter("EM_RUC", sap.ui.model.FilterOperator.EQ, this.varRucDeLaEmpresa);
			filterOrdenCompra.push(filter);
			//var url = "/odatabnv/odata2.svc/";
			var url = "" + this.varTableURL + "/";
			var oModelJson = new sap.ui.model.odata.v2.ODataModel(url, true);
			//oModelJson.read("/T_OC_DETs?$format=json", {
			/*oModelJson.read("/" + this.varTableT_OC_DET + "?$format=json", {
				filters: filterOrdenCompra,*/

			// PARAMETRO SOLO PARA ADMIN
			let o_tipo_de_usuario = oModel.getProperty("/listTipoDeUsuario");
			let o_param_tipo_de_usuario = o_tipo_de_usuario === "GADM" ? "&USR=" + oModel.getProperty("/usuarioLoginID") : "";

			$.ajax({ //MM-AJUSTES-20250603
				type: "GET",
				cache: false,
				url: "/cpdb2/getIng.php?SOC=" + oModel.getProperty("/usuarioSociedad") + "&EST=" + o_param_tipo_de_usuario,
				success: function (response) {
					const data = JSON.parse(response).T_ING_DET;
					console.log(data);

					let o_vector = [];
					let o_llave = {};
					data.forEach(reg => {
						o_llave = {};
						o_llave.ALMACEN = reg.ALM_MAT;
						o_llave.CENTROS = "";
						o_llave.CENTROV = "";
						o_llave.COMPRADORS = "";
						o_llave.COMPRADORV = "";
						o_llave.DE_ANO = reg.DOC_ING_ANO;
						o_llave.DE_CANTIDAD = reg.CANT_ITEM;
						o_llave.DE_CANTIDAD_A_FACTURAR = reg.CANT_ITEM_PEND;
						o_llave.DE_COD_EMPRESA = "";
						o_llave.DE_CONDICION = "";
						o_llave.DE_DESCRIPCION = reg.DESC_ITEM;
						o_llave.DE_DIRECCION = "";
						o_llave.DE_DOC_MATERIAL = "";
						o_llave.DE_ESTADO = "";
						o_llave.DE_FACTURA = "";
						o_llave.DE_FEC_ACEPTACION = "";
						o_llave.DE_FEC_CONTABILIZACION = "";
						o_llave.DE_FEC_REGISTRO = reg.FEC_ING;
						o_llave.DE_FLAC = reg.EST_ING;
						o_llave.DE_GUIA_REMISION = reg.REF_ING;
						o_llave.DE_HOJA_ENTRADA = "";
						o_llave.DE_IGV = "";
						o_llave.DE_LIBERADO = "";
						o_llave.DE_MONEDA = reg.MON_ITEM;
						o_llave.DE_NUMERO_ORDEN = reg.OC_ING;
						o_llave.DE_NUM_ACEPTACION = "";
						o_llave.DE_NUM_ARTICULO = "";
						o_llave.DE_NUM_DOC_SAP = "";
						o_llave.DE_NUM_FACTURA = "";
						o_llave.DE_NUM_MATERIAL = "";
						o_llave.DE_NUM_SERVICIO = "";
						o_llave.DE_PEDIDO = "";
						o_llave.DE_POSICION = reg.OC_ING_POS;
						o_llave.DE_POS_DOC_MATERIAL = reg.POS_ING;
						o_llave.DE_PRECIO = "";
						o_llave.DE_SITUACION1 = "";
						o_llave.DE_SITUACION2 = "";
						o_llave.DE_SUBTOTAL = "";
						o_llave.DE_TIPO = reg.TIPO_DOC_ING;
						o_llave.DE_TOTAL = reg.IMP_ITEM;
						o_llave.DE_UND_MEDIDA = reg.UN_ITEM;
						o_llave.DOC_PROVEEDOR = "";
						o_llave.EM_RUC = this.fun_obtener_ruc_empresa(reg.SOCIEDAD);
						o_llave.LOTE = reg.LOTE_MAT;
						o_llave.NON_CENTRO = "";
						o_llave.NOTA_RECEPCION = "";
						o_llave.NROSOLICITU = "";
						o_llave.NRO_CONTRATO = "";
						o_llave.RECEPTOR = "";
						o_llave.REFERENCIA = "";
						o_llave.SOLICITUDS = "";
						o_llave.UBICACION = "";
						o_llave.USUARIO = "";
						o_llave.US_RUC = reg.NIF_EMP_USR;
						o_llave.COD_ITEM = reg.COD_ITEM;
						o_llave.DESC_UN_ITEM = reg.DESC_UN_ITEM;
						o_llave.POS_REQ_OC = reg.POS_REQ_OC;
						o_llave.REF_ING = reg.REF_ING;
						o_llave.REQ_OC = reg.REQ_OC;
						o_llave.UN_ITEM_PEND = reg.UN_ITEM_PEND;
						o_llave.DOC_ING = reg.DOC_ING;
						o_llave.HES_ING = reg.HES_ING; //MM-AJUSTES-20250917
						o_llave.selectItem = false;
						o_vector.push(o_llave);
					});
					console.log(o_vector);
					oModel.setProperty("/listaValesIngreso", o_vector);
					this.getView().setBusy(false);

				}.bind(this),
				error: function (oError) {
					this.getView().setBusy(false);
					oModel.setProperty("/listaValesIngreso", []);
					MessageToast.show("No se pudo establecer conexión con la base de datos. Por favor, acceder nuevamente o contactese con el área de TI (001)");
				}.bind(this)
			});

			var oCodFinalDetraccion = "N.A.";
			console.log(oCodFinalDetraccion);

			var oDesFinalDetraccion = "No válido";
			console.log(oDesFinalDetraccion);

			// MAURO 20211014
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

		btnFacturarMesage: function () {
			console.log("Facturar");

			var itemComboboxRetrac2 = this.getView().byId("idCodigoDetra2").getSelectedItem().getKey();/// 20220425
			/// 20200608
			var oThis = this;
			var oView = oThis.getView();
			var oModel = oView.getModel("myParam");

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

			let textDecision = "";
			if (itemComboboxRetrac2 === "N.A." || itemComboboxRetrac2 === "NA") { // MAURO 20211014
				textDecision = "NO";
			} else {
				textDecision = "SI";
			}

			var dialog = new sap.m.Dialog({
				title: 'Mensaje', // MAURO 20211014
				contentWidth: "600px",
				type: 'Message',
				state: 'Success',
				content: [
					new sap.m.Label({
						text: "Factura ",
						wrapping: true,
						width: "10%"
					}),
					new sap.m.Label({
						text: textDecision,
						wrapping: true,
						design: "Bold",
						width: "5%"
					}),
					new sap.m.Label({
						text: " está afecta a detracción. ¿Está seguro que desea realizar el registro?",
						wrapping: true,
						width: "85%"
					}),
				],
				beginButton: new sap.m.Button("idOK", { //gm26102021
					text: 'OK',
					type: 'Transparent',
					press: function () {
						dialog.close();
						console.log("Aceptar") //gm26102021
						sap.ui.getCore().byId("idOK").setEnabled(false); //gm26102021
						this.btnFacturar2();
					}.bind(this)
				}),
				endButton: new sap.m.Button({
					text: 'Cancelar',
					type: 'Transparent',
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
			console.log("btnFacturar2");
			//this.metFadeBoxIni();
			this.contDetalle = 0;
			this.contPosicion = 0;
			this.contDocumentoData = 0;
			this.contDocumentoRepo = 0;

			this.varTotalInsertEje = 0;
			this.varTotalInsertEjeError = 0;
			this.varTotalInsertEjeErrorVal = false;
			var itemSeleccionado = this.getView().byId("idComboTipo").getSelectedItem();

			if (itemSeleccionado !== null && itemSeleccionado !== undefined) {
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

				var totalDesc = this.getView().byId("idTotalDescuentos").getValue();
				var totalIGV = this.getView().byId("idTotalIGV").getValue();
				var totalSinIGV = this.getView().byId("idImporteTotalIGV").getValue();
				var totalImp = this.getView().byId("idImporteTotal").getValue();
				var totalValReferencial = this.getView().byId("idValorReferencial").getValue(); //I@MM-21/12/2021-Ticket-2021-999

				var oObtenerCodigoIGV = this.obtenerCodigoIGV(totalIGV, totalSinIGV)

				var oView22 = this.getView();
				var oModel22 = oView22.getModel("myParam");
				var listDocsAdjuntarFac = oModel22.getProperty("/listDocAdjuntarFac");
				var listItemFacturasaux = oModel22.getProperty("/listItemFacturas");
				var listItemFacturaPosicionsaux = oModel22.getProperty("/listItemFacturaPosicion");
				var listTblPRODCOMP0 = (listItemFacturasaux.length > 0) ? JSON.parse(JSON.stringify(listItemFacturasaux)) : [];
				var listTblPRODCOMP0Posicion = (listItemFacturaPosicionsaux.length > 0) ? JSON.parse(JSON.stringify(listItemFacturaPosicionsaux)) : [];
				var listTblPRODCOMP0DOC = (listDocsAdjuntarFac.length > 0) ? JSON.parse(JSON.stringify(listDocsAdjuntarFac)) : [];

				this.detalleFacturaGlobal = listTblPRODCOMP0;
				this.detallePosFacturaGlobal = listTblPRODCOMP0Posicion;
				this.detalleAdjuntoGlobal = listTblPRODCOMP0DOC;

				oView22.setModel(oModel22);

				var varTabla = oModel22.getProperty("/listTablaDocumentos");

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
				var listItemDetalleFactura = model.getProperty("/listItemDetalleFactura");
				var mensaje = "";
				var halloError = "";
				for (var a = 0; a < listItemDetalleFactura.length; a++) {
					var itemsOC = listItemDetalleFactura[a].clistItemsOrdenCompra;
					for (var b = 0; b < itemsOC.length; b++) {
						if (itemsOC[b].DE_POS_DOC_MATERIAL === "" || itemsOC[b].DE_POS_DOC_MATERIAL === null || itemsOC[b].DE_POS_DOC_MATERIAL ===
							undefined) {
							halloError = "x";
							mensaje = "Posición incorrecta. Se procede con la anulación del registro.";
							break;
						}
						if (listItemDetalleFactura[a].clistItemDetalleFacturaCodigo === "" || listItemDetalleFactura[a].clistItemDetalleFacturaCodigo ===
							null || listItemDetalleFactura[a].clistItemDetalleFacturaCodigo ===
							undefined) {
							halloError = "x";
							mensaje = "Código incorrecto. Se procede con la anulación del registro.";
							break;
						}
						if (listItemDetalleFactura[a].clistItemDetalleFacturaDescripcion === "" || listItemDetalleFactura[a].clistItemDetalleFacturaDescripcion ===
							null || listItemDetalleFactura[a].clistItemDetalleFacturaDescripcion ===
							undefined) {
							halloError = "x";
							mensaje = "Descripción incorrecta. Se procede con la anulación del registro.";
							break;
						}
						if (itemsOC[b].DE_CANTIDAD === "" || itemsOC[b].DE_CANTIDAD === null || itemsOC[b].DE_CANTIDAD ===
							undefined) {
							halloError = "x";
							mensaje = "Cantidad incorrecta. Se procede con la anulación del registro.";
							break;
						}
						if (listItemDetalleFactura[a].clistItemDetalleFacturaPreUnixItem === "" || listItemDetalleFactura[a].clistItemDetalleFacturaPreUnixItem ===
							null || listItemDetalleFactura[a].clistItemDetalleFacturaPreUnixItem ===
							undefined) {
							halloError = "x";
							mensaje = "P.U sin IGV incorrecto. Se procede con la anulación del registro.";
							break;
						}
						if (listItemDetalleFactura[a].clistItemDetalleFacturaPreVenxItem === "" || listItemDetalleFactura[a].clistItemDetalleFacturaPreVenxItem ===
							null || listItemDetalleFactura[a].clistItemDetalleFacturaPreVenxItem ===
							undefined) {
							halloError = "x";
							mensaje = "P.U con IGV incorrecto. Se procede con la anulación del registro.";
							break;
						}
					}
					if (halloError === "x") {
						break;
					}
				}
				halloError = "";
				if (halloError === "") {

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
					SOHeader.DIRECCION = cabecera[11].value.trim().substring(0, 249);
					SOHeader.NOM_DEM_RAZ = cabecera[2].value.trim().substring(0, 49);
					SOHeader.NOM_COMERCIAL = cabecera[3].value.trim().substring(0, 49);
					SOHeader.TIPO_DOC = cabecera[5].value.trim();
					SOHeader.RUC_ADQ = cabecera[6].value.trim();
					SOHeader.NOM_DEM_RAZ_ADQ = cabecera[7].value.trim().substring(0, 49);
					SOHeader.MONEDA = cabecera[8].value.trim();
					SOHeader.TASA_IGV = cabecera[9].value.trim();
					SOHeader.TOTAL_DESC = totalDesc.trim();
					SOHeader.TOTAL_IGV = totalIGV.trim();
					SOHeader.TOTAL_IMP = totalImp.trim();
					SOHeader.FC_FEC_REGISTRO = date;
					SOHeader.TIPO_CARGA = itemSeleccionado.getKey();
					SOHeader.TIPO_OPERACION = "";
					SOHeader.CODIGO_CONCENTRACION = "";
					SOHeader.FC_HORA_REGISTRO = time;
					SOHeader.FC_USER_REGISTRO = usuario;
					SOHeader.ESTADO = "P";
					SOHeader.FEC_JOB = "";
					SOHeader.FEC_PAGO = "";
					SOHeader.FEC_TEN = totalValReferencial.trim();
					SOHeader.TEXTO_CAB_DOCUMENTO = "";
					oModel22.setProperty("/listConsultaResumenFactura", SOHeader);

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
						llavePos.CODIGO = listItemDetalleFactura[a].clistItemDetalleFacturaCodigo.substring(0, 29);
						llavePos.DESCRIPCION = listItemDetalleFactura[a].clistItemDetalleFacturaDescripcion.substring(0, 99);
						llavePos.UND_MED = listItemDetalleFactura[a].clistItemDetalleFacturaUniMedida;
						if (listItemDetalleFactura[a].clistItemDetalleFacturaCantidad === "NaN") {
							llavePos.CANTIDAD = "0.00";
						} else {
							llavePos.CANTIDAD = parseFloat(listItemDetalleFactura[a].clistItemDetalleFacturaCantidad).toFixed(2);
						}
						if (listItemDetalleFactura[a].clistItemDetalleFacturaPreUnixItem === "NaN") {
							llavePos.PRE_UNI = "0.00";
						} else {
							llavePos.PRE_UNI = parseFloat(listItemDetalleFactura[a].clistItemDetalleFacturaPreUnixItem).toFixed(2);
						}
						if (listItemDetalleFactura[a].clistItemDetalleFacturaPreVenxItem === "NaN") {
							llavePos.PRE_VENTA = "0.00";
						} else {
							llavePos.PRE_VENTA = parseFloat(listItemDetalleFactura[a].clistItemDetalleFacturaPreVenxItem).toFixed(2);
						}
						vector_1.push(llavePos)

						var itemsOC = listItemDetalleFactura[a].clistItemsOrdenCompra;
						for (var b = 0; b < itemsOC.length; b++) {
							llaveItem = {};
							llaveItem.EM_RUC = this.varRucDeLaEmpresa;
							llaveItem.US_RUC = usuario;
							llaveItem.ID_FACTURA = paginaCard.description;
							var o_numero_corre = b + 1;
							llaveItem.POS_FACTURA = o_numero_corre.toString();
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
							llaveItem.PRECIO_ING = itemsOC[b].DE_TOTAL.toString().replace(',', '');
							llaveItem.CODIGO = "";
							if (itemsOC[b].DE_DESCRIPCION !== "" && itemsOC[b].DE_DESCRIPCION !== null && itemsOC[b].DE_DESCRIPCION !== undefined) {
								llaveItem.DESCRIPCION = itemsOC[b].DE_DESCRIPCION.substring(0, 99);
							} else {
								llaveItem.DESCRIPCION = "";
							}
							llaveItem.UND_MED = itemsOC[b].DE_MONEDA;
							llaveItem.CANTIDAD = parseFloat(itemsOC[b].DE_CANTIDAD.trim().toString().replace(',', '')).toFixed(2);

							var tipo = itemsOC[b].DE_TIPO;
							if (tipo === "M") {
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
							llaveItem.PRE_UNI = "";
							llaveItem.PRE_VENTA = "";
							if (itemsOC[b].DE_POS_DOC_MATERIAL !== "" && itemsOC[b].DE_POS_DOC_MATERIAL !== null && itemsOC[b].DE_POS_DOC_MATERIAL !==
								undefined) {
								llaveItem.DE_POS_DOC_MATERIAL = itemsOC[b].DE_POS_DOC_MATERIAL;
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
							if (itemsOC[b].DE_ANO !== "" && itemsOC[b].DE_ANO !== null && itemsOC[b].DE_ANO !== undefined) { //MM-AJUSTES-20250603
								llaveItem.DE_ANO = itemsOC[b].DE_ANO;
							} else {
								llaveItem.DE_ANO = "";
							}
							llaveItem.DOC_ING = itemsOC[b].DOC_ING; //MM-AJUSTES-20250603
							vector_2.push(llaveItem)
						}
					}

					let o_o_num_detraccion = "";
					if (this.getView().byId("idCodigoDetra2").getSelectedItem().getKey() !== "NA") {
						o_o_num_detraccion = this.getView().byId("idCodigoDetra2").getSelectedItem().getKey();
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
						"REF_OC": vector_2[0].OC_NUMERO_ORDEN !== "" ? vector_2[0].OC_NUMERO_ORDEN : "",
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
						o_llave_tfp.DOC_ING = reg.DOC_ING;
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
						"T_DOC_REL": o_t_fac_pos,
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

				} else {
					var dialog = new sap.m.Dialog({
						title: "Mensaje de Error",
						type: "Message",
						state: "Error",
						height: "auto",
						icon: "sap-icon://accept",
						content: [
							new sap.ui.layout.VerticalLayout({
								width: "100%",
								content: [
									new sap.m.Label({
										text: "El registro de factura tiene errores: ",
										design: "Bold"
									}), new sap.m.Label({
										text: " " + mensaje
									})
								]
							})
						],
						beginButton: new sap.m.Button({
							text: "Aceptar",
							press: function () {
								this.getView().setBusy(false);
								dialog.close();
							}.bind(this)
						}),
						afterClose: function () {
							dialog.destroy();
						}
					});
					dialog.open();
				}
			} else {
				sap.m.MessageToast.show("Se requiere seleccionar el tipo de carga .");
			}

		},

		append2: function () {
			return this.domManip(arguments, true, function (elem) {
				if (this.nodeType === 1) {
					this.appendChild(elem); //<====
				}
			});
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

		funValidarConteoDeRegistros: function () {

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
							this.getRouter().navTo("Vista_Menu_Principal");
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
							this.getRouter().navTo("Vista_Menu_Principal");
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
							this.getRouter().navTo("Vista_Menu_Principal");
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
							this.getRouter().navTo("Vista_Menu_Principal");
						}.bind(this)
					}),
					afterClose: function () {
						dialogA.destroy();
					}
				});
				dialogA.open();
			}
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
				console.log(err);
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
			var varDocumentosNoObli = "Para suministros: ( VM - GR ) u OD para otros tipos de documentos"; //MM-20241029-QUIT-GR
			if (varSelecTipoCarga === "M") {
				varDocumentosObli = "( 01 - CR ) xml y ( 01 - OC ) pdf"; // MAURO 20211014 //I@MM-17/01/2022-Ticket-2022-538 //MM-20241029-QUIT-GR
			} else if (varSelecTipoCarga === "S") {
				varDocumentosObli = "( 01 - CR ) xml y ( 01 - OS - HE ) pdf";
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
					}.bind(this)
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
							sap.ui.getCore().byId("idAceptar").setEnabled(true);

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
							oModel.setProperty("/listSDocumentosSustentos", aCurrentFiles); //listSDocumentosSustentos

							console.log("Documentos acumulados con binario:", oModel.getProperty("/listSDocumentosSustentos"));
							dialog.setBusy(false); //20250925
						}.bind(this), //I@MM-17/01/2022-Ticket-2022-538
						//fileType: ["pdf", "doc", "xml"],
						buttonText: "Buscar",
						style: "Transparent",
						icon: "sap-icon://laptop"
					}),
					new sap.m.Label({
						text: "",
						width: "3%"
					}),
					new sap.m.Button("idAceptar", {
						text: "Subir",
						width: "27%",
						type: "Emphasized",
						press: function () {
							dialog.setBusy(true);
							//var view = this.getView();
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
								var oDocumentosSustentos = oModel.getProperty("/listSDocumentosSustentos"); //listSDocumentosSustentos

								this.o_doc_si_existe = 0;
								this.o_doc_no_existe = 0;
								var o_vector_dos = [];
								var o_llave_dos = {};
								for (var i = 0; i < oDocumentosSustentos.length; i++) {

									var file = oDocumentosSustentos[i];
									var reg = oDocumentosSustentos[i];
									/* var file = sap.ui.getCore()._file; */

									var varTamanoDeArchivo = file.size;

									var o_validar_doc_tabla = this.fun_validar_doc_tabla(file.name);

									if (!o_validar_doc_tabla) {

										if (varTamanoDeArchivo !== 0) {
											sap.ui.getCore().byId("idAceptar").setEnabled(true);
											// Extraer Datos del nombre del Documento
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

												// Validar Datos de Cabecera con el nombre del Documento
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

													for (var ii = 0; ii < vectortxt1.length; ii++) {
														/* if (vectortxt1[ii].Dato === docSerieComp) {
															llave.clistTabDocuSerie = docSerieComp;
														} */
														/* if (varUltimoValor === docNumeroComp) {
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

													const o_tipos_documentos = ["OC", "VI", "CO", "HE", "IT", "CD"];//GM-22112025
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

												// Validar Datos de Cabecera con el nombre del Documento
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

													const o_tipos_documentos = ["01", "GR", "CR", "CD"];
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
									if (this.getView().byId("idComboTipo").getSelectedItem().getKey() === "M") {
										oData = [
											{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
											{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
											{ TIPO: "OC", DESCRIPCION: "Orden de Compra", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-OC-NNNNNNNNNN" },
											{ TIPO: "VI", DESCRIPCION: "Vale de entrada de mercancía", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-VI-NNNNNNNNNN" },
											{ TIPO: "GR", DESCRIPCION: "Guía de Remisión", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-GR-SSSS-NNNNNNNN" },
											{ TIPO: "CD", DESCRIPCION: "CDR Sunat", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-CD-SSSS-NNNNNNNN" },
											{ TIPO: "CO", DESCRIPCION: "Cotizaciones", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-CO-NNNNNNNNNN" },
											{ TIPO: "OT", DESCRIPCION: "Otros", EXTENSION: "*", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-OT-NNNNNNNNNN" }

										]
									} else if (this.getView().byId("idComboTipo").getSelectedItem().getKey() === "S") {
										oData = [
											{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
											{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
											{ TIPO: "OC", DESCRIPCION: "Orden de Compra de servicio", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-OC-NNNNNNNNNN" },
											{ TIPO: "HE", DESCRIPCION: "HES", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-HE-NNNNNNNNNN" },
											{ TIPO: "IT", DESCRIPCION: "Informe técnico", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-IT-NNNNNNNNNN" },
											{ TIPO: "CD", DESCRIPCION: "CDR Sunat", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-CD-SSSS-NNNNNNNN" },
											{ TIPO: "CO", DESCRIPCION: "Cotizaciones", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-CO-NNNNNNNNNN" },
											{ TIPO: "IS", DESCRIPCION: "Informe servicio", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-IF-NNNNNNNNNN" },
											{ TIPO: "S4", DESCRIPCION: "Suspension Renta 4ta", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-S4-NNNNNNNNNN" },
											{ TIPO: "OT", DESCRIPCION: "Otros", EXTENSION: "*", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-OT-NNNNNNNNNN" }
										]
									}

									var oModel = this.getView().getModel("myParam");
									oModel.setProperty("/oDataDocumentosSubir", oData);
									return oPopover;
								}.bind(this));
							}
							this._pPopover.then(function (oPopover) {
								oPopover.openBy(oButton);
								let oData = [];
								if (this.getView().byId("idComboTipo").getSelectedItem().getKey() === "M") {
									oData = [
										{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
										{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
										{ TIPO: "OC", DESCRIPCION: "Orden de Compra", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-OC-NNNNNNNNNN" },
										{ TIPO: "VI", DESCRIPCION: "Vale de entrada de mercancía", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-VI-NNNNNNNNNN" },
										{ TIPO: "GR", DESCRIPCION: "Guía de Remisión", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-GR-SSSS-NNNNNNNN" },
										{ TIPO: "CD", DESCRIPCION: "CDR Sunat", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-CD-SSSS-NNNNNNNN" },
										{ TIPO: "CO", DESCRIPCION: "Cotizaciones", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-CO-NNNNNNNNNN" },
										{ TIPO: "OT", DESCRIPCION: "Otros", EXTENSION: "*", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-OT-NNNNNNNNNN" }

									]
								} else if (this.getView().byId("idComboTipo").getSelectedItem().getKey() === "S") {
									oData = [
										{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
										{ TIPO: "01", DESCRIPCION: "Factura", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-01-SSSS-NNNNNNNN" },
										{ TIPO: "OC", DESCRIPCION: "Orden de Compra de servicio", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-OC-NNNNNNNNNN" },
										{ TIPO: "HE", DESCRIPCION: "HES", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-HE-NNNNNNNNNN" },
										{ TIPO: "IT", DESCRIPCION: "Informe técnico", EXTENSION: "PDF", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-IT-NNNNNNNNNN" },
										{ TIPO: "CD", DESCRIPCION: "CDR Sunat", EXTENSION: "XML", OBLIGATORIO: "X", ESTRUCTURA: "RRRRRRRRRRR-CD-SSSS-NNNNNNNN" },
										{ TIPO: "CO", DESCRIPCION: "Cotizaciones", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-CO-NNNNNNNNNN" },
										{ TIPO: "IS", DESCRIPCION: "Informe servicio", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-IF-NNNNNNNNNN" },
										{ TIPO: "S4", DESCRIPCION: "Suspension Renta 4ta", EXTENSION: "PDF", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-S4-NNNNNNNNNN" },
										{ TIPO: "OT", DESCRIPCION: "Otros", EXTENSION: "*", OBLIGATORIO: "", ESTRUCTURA: "RRRRRRRRRRR-OT-NNNNNNNNNN" }
									]
								}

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
						var comboDetra2 = this.getView().byId("idCodigoDetra2");//I@LL-06/05/2022-Ticket-2022-0602
						//comboDetra2.getBinding("items").refresh(true);
						/* var firstItem2 = comboDetra2.getItems()[0];
						comboDetra2.setSelectedItem(firstItem2, true); */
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
							if (this.getView().byId("idComboTipo").getSelectedItem().getKey() === "M") {

								var contTipo = 0;
								for (var k = 0; k < vartamtblDocOK; k++) {
									var opcFiltro = oModel.getProperty("/listTablaDocumentos/" + k + "/clistTabDocuTipo");
									var opcFiltroExtension = oModel.getProperty("/listTablaDocumentos/" + k + "/clistTabDocuExension");

									if ((opcFiltro === "01"/*  || opcFiltro === "08" */) && opcFiltroExtension === "text/xml") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "01" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "OC" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "VI" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "GR" && opcFiltroExtension === "application/pdf") {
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

								if (contTipo < 5 || this.g_validar_documentos !== "X") {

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
									this.verificarAsignaciónPosFactura();
									this.varGlobalContDocu = contTipo;
									dialog.close();
								}

							} else if (this.getView().byId("idComboTipo").getSelectedItem().getKey() === "S") {

								var contTipo = 0;
								for (var k = 0; k < vartamtblDocOK; k++) {
									var opcFiltro = oModel.getProperty("/listTablaDocumentos/" + k + "/clistTabDocuTipo");
									var opcFiltroExtension = oModel.getProperty("/listTablaDocumentos/" + k + "/clistTabDocuExension");

									if ((opcFiltro === "01" /* || opcFiltro === "08" */) && opcFiltroExtension === "text/xml") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "01" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "OC" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "HE" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
									else if (opcFiltro === "IT" && opcFiltroExtension === "application/pdf") {
										contTipo = contTipo + 1;
									}
								}
								this.varGlobalContDocu = contTipo;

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

								if (contTipo < 5 || this.g_validar_documentos !== "X") {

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
					}.bind(this)
				}),
				afterClose: function () {
					dialog.destroy();
				}
			});
			dialog.open();
		},

		encode_utf8: function (s) {
			return unescape(encodeURIComponent(s));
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

		funObtenerSelecValesIngreso: function (tbTotal, tbFaltante) {

			// Llamar modelo
			var oThis = this;
			var oModel = oThis.getView().getModel("myParam");

			var varTamTotal = tbTotal.length;
			var varTamFaltante = tbFaltante.length;

			var tbSeleccionado = [];
			var varCont = 0;
			for (var i = 0; i < varTamTotal; i++) {
				varCont = 0;
				for (var j = 0; j < varTamFaltante; j++) {
					if (tbTotal[i].DE_POSICION === tbFaltante[j].DE_POSICION &&
						tbTotal[i].DE_NUMERO_ORDEN === tbFaltante[j].DE_NUMERO_ORDEN &&
						tbTotal[i].DE_DOC_MATERIAL === tbFaltante[j].DE_DOC_MATERIAL &&
						tbTotal[i].DE_POS_DOC_MATERIAL === tbFaltante[j].DE_POS_DOC_MATERIAL) {
						varCont++;
					}
				}
				if (varCont === 0) {
					tbSeleccionado.push(tbTotal[i]);
				}
			}

			oModel.setProperty("/listSeleccionValesIngreso", tbSeleccionado);
		},

		funEliminarCeros: function (valor) {
			if (valor !== "" && valor !== null && valor !== undefined) {
				//valor = parseFloat(valor, 10).toFixed(2);
				//valor = valor.toString();
				var opc = 1;
				var varResulTexto = "";
				for (var i = 0; i < valor.length; i++) {
					if (opc !== 0) {
						if (valor.substring(i, i + 1) !== "0") {
							varResulTexto = varResulTexto + valor.substring(i, i + 1);
							opc = 0;
						}
					} else {
						varResulTexto = varResulTexto + valor.substring(i, i + 1);
					}
				}
				return varResulTexto;
			} else {
				return "";
			}
		},
		onPress_logout: function () { window.location.replace('./logout'); },

	});

});