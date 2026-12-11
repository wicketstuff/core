/* Copyright (c) 2013 Martin Knopf
 *
 * Licensed under the MIT license;
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://opensource.org/licenses/MIT
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

QUnit.module('UrlUtil tests');

/*
 * Puts UrlUtil and the location into the given state. The query is written
 * with history.replaceState() because assigning window.location.search
 * reloads the page and aborts the run. editedFragment is a static that init()
 * doesn't reset, so it is cleared here: without that the two assertions on it
 * would pass on whatever the previous test left behind.
 */
function givenLocation(search, hash) {
	"use strict";
	UrlUtil.init({});
	const url = new URL(window.location.href);
	url.search = search;
	window.history.replaceState({}, '', url.pathname + url.search + hash);
	UrlUtil.editedFragment = false;
}

QUnit.test('setFragment prefixes the fragment identifier', function (assert) {
	"use strict";
	givenLocation('', '');
	UrlUtil.setFragment('newState');
	assert.equal(window.location.hash, '#!newState');
});

QUnit.test('setFragment(key, value) prefixes the fragment identifier', function (assert) {
	"use strict";
	givenLocation('', '');
	UrlUtil.setFragment('key', 'value');
	assert.equal(window.location.hash, '#!key=value');
});

QUnit.test('putFragmentParameter concatenates', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	UrlUtil.putFragmentParameter('hashParam', '666', '|');
	assert.equal(window.location.hash, '#!hashParam=1|666');
});

QUnit.test('joinQueryAndFragment merges hash and query', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	assert.deepEqual(UrlUtil.joinQueryAndFragment(), { hashParam: '1', queryParam: '2' });
});

QUnit.test('init forgets the Wicket AJAX call', function (assert) {
	"use strict";
	UrlUtil.setWicketAjaxCall(function () {});
	UrlUtil.init({});
	assert.notOk(UrlUtil.wicketAjaxCall, "init() forgets the registered Wicket AJAX call");
});

QUnit.test('putFragmentParameter prefixes the first fragment parameter', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '');
	UrlUtil.putFragmentParameter('newParam', '666');
	assert.equal(window.location.hash, '#!newParam=666');
});

QUnit.test('putFragmentParameter appends another fragment parameter', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	UrlUtil.putFragmentParameter('newParam', '666');
	assert.equal(window.location.hash, '#!hashParam=1&newParam=666');
});

QUnit.test('putFragmentParameter overwrites an existing fragment parameter', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	UrlUtil.putFragmentParameter('hashParam', '666');
	assert.equal(window.location.hash, '#!hashParam=666');
});

QUnit.test('removeFragmentParameter keeps the other fragment parameters', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1&newParam=666');
	UrlUtil.removeFragmentParameter('hashParam');
	assert.equal(window.location.hash, '#!newParam=666');
});

QUnit.test('removeFragmentParameter drops the prefix for the last fragment parameter', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	UrlUtil.removeFragmentParameter('hashParam');
	assert.equal(window.location.hash, '');
});

QUnit.test('putFragmentParameter sets editedFragment', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	UrlUtil.putFragmentParameter('hashParam', '666');
	assert.ok(UrlUtil.editedFragment);
});

QUnit.test('removeFragmentParameter sets editedFragment', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	UrlUtil.removeFragmentParameter('hashParam');
	assert.ok(UrlUtil.editedFragment);
});

QUnit.test('putFragmentParameter adds a value where the parameter doesn\'t exist yet', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!hashParam=1');
	UrlUtil.putFragmentParameter('newParam', '666', '|');
	assert.equal(window.location.hash, '#!hashParam=1&newParam=666');
});

QUnit.test('putFragmentParameter adds a value where no parameter exists yet', function (assert) {
	"use strict";
	givenLocation('?queryParam=2', '#!');
	UrlUtil.putFragmentParameter('newParam', '666', '|');
	assert.equal(window.location.hash, '#!newParam=666');
});
