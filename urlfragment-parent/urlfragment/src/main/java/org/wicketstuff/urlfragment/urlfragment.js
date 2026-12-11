/* Licensed under the Apache License, Version 2.0 (the "License") http://www.apache.org/licenses/LICENSE-2.0 */
(() => {
	'use strict';

	const defaults = {
		fragmentIdentifierSuffix: '!',
		keyValueDelimiter: '='
	};

	class UrlUtil {
		static sentParametersOnInitialPageLoad = false; // used to avoid executing the Wicket AJAX call infinitely
		static editedFragment = false;
		static queryPrefix = '?';
		static wicketAjaxCall = undefined;

		static init(options) {
			UrlUtil.options = Object.assign({}, defaults, options);
			UrlUtil.hashIdentifier = `#${UrlUtil.options.fragmentIdentifierSuffix}`;
			UrlUtil.parameterPattern = new RegExp(`([^&${UrlUtil.options.keyValueDelimiter}]+)${UrlUtil.options.keyValueDelimiter}?([^&]*)(?:&+|$)`, 'g');
			UrlUtil.wicketAjaxCall = undefined;
		}

		static setFragment(name, value) {
			UrlUtil.editedFragment = true;
			if (value) {
				window.location.hash = `${UrlUtil.hashIdentifier}${name}${UrlUtil.options.keyValueDelimiter}${value}`;
			} else {
				window.location.hash = `${UrlUtil.hashIdentifier}${name}`;
			}
		}

		static getQueryParameters() {
			return UrlUtil.getParameters(window.location.search, UrlUtil.queryPrefix);
		}

		static getFragmentParameters() {
			return UrlUtil.getParameters(window.location.hash, UrlUtil.hashIdentifier);
		}

		static getParameters(urlPart, prefix) {
			let urlPartWithoutPrefix = (urlPart || prefix).substr(prefix.length);
			const parameterMap = {};
			urlPartWithoutPrefix.replace(UrlUtil.parameterPattern, function(match, key, value) {
				parameterMap[key] = value;
			});
			return parameterMap;
		}

		static putFragmentParameter(name, value, keyValuePairDelimiter) {
			const fragmentParameters = UrlUtil.getFragmentParameters();
			let hash = UrlUtil.hashIdentifier;

			if (keyValuePairDelimiter && fragmentParameters[name]) {
				fragmentParameters[name] = fragmentParameters[name].concat(keyValuePairDelimiter).concat(value);
			} else {
				fragmentParameters[name] = value;
			}

			for (let parameter in fragmentParameters) {
				const hashBegin = hash === UrlUtil.hashIdentifier ? '' : '&';
				hash = hash.concat(hashBegin).concat(parameter).concat(UrlUtil.options.keyValueDelimiter)
						.concat(fragmentParameters[parameter]);
			}

			UrlUtil.editedFragment = true;
			window.location.hash = hash;
		}

		static removeFragmentParameter(name) {
			const fragmentParameters = UrlUtil.getFragmentParameters();
			let hash = UrlUtil.hashIdentifier;

			for (let parameter in fragmentParameters) {
				const hashBegin = hash === UrlUtil.hashIdentifier ? '' : '&';
				if (parameter != name) {
					hash = hash.concat(hashBegin).concat(parameter).concat(UrlUtil.options.keyValueDelimiter)
							.concat(fragmentParameters[parameter]);
				}
			}

			UrlUtil.editedFragment = true;
			window.location.hash = hash === UrlUtil.hashIdentifier ? '' : hash;
		}

		static joinQueryAndFragment() {
			return Object.assign({}, UrlUtil.getFragmentParameters(), UrlUtil.getQueryParameters());
		}

		static sendUrlParameters() {
			if (!UrlUtil.sentParametersOnInitialPageLoad) {
				UrlUtil.wicketAjaxCall();
				UrlUtil.sentParametersOnInitialPageLoad = true;
			}
		}

		static back() {
			if (UrlUtil.editedFragment) { // hashchange through set/add/removeFragmentParameter
				UrlUtil.editedFragment = false;
			} else { // hashchange through back button
				UrlUtil.wicketAjaxCall();
			}
		}

		static setWicketAjaxCall(ajaxCallFunction) {
			UrlUtil.wicketAjaxCall = ajaxCallFunction;
		}
	}

	window.UrlUtil = UrlUtil;
})();
