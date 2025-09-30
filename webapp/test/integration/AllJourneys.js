/* global QUnit*/

sap.ui.define([
	"sap/ui/test/Opa5",
	"HR/zclearance_it/test/integration/pages/Common",
	"sap/ui/test/opaQunit",
	"HR/zclearance_it/test/integration/pages/IT",
	"HR/zclearance_it/test/integration/navigationJourney"
], function (Opa5, Common) {
	"use strict";
	Opa5.extendConfig({
		arrangements: new Common(),
		viewNamespace: "HR.zclearance_it.view.",
		autoWait: true
	});
});