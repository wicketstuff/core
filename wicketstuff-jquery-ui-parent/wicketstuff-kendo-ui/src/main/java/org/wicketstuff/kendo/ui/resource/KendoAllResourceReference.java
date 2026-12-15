/*
 * Licensed to the Apache Software Foundation (ASF) under one or more
 * contributor license agreements.  See the NOTICE file distributed with
 * this work for additional information regarding copyright ownership.
 * The ASF licenses this file to You under the Apache License, Version 2.0
 * (the "License"); you may not use this file except in compliance with
 * the License.  You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
package org.wicketstuff.kendo.ui.resource;

import org.apache.wicket.request.resource.ResourceReference;
import org.wicketstuff.jquery.core.resource.JQueryUrlResourceReference;

/**
 * Provides the {@link ResourceReference} for the kendo-all javascript library (CDN).<br>
 * Excerpt: Kendo UI commercial licenses may be obtained at<br>
 * http://www.telerik.com/purchase/license-agreement/kendo-ui-complete<br>
 * If you do not own a commercial license, this file shall be governed by the trial license terms.<br>
 * 
 * @author Sebastien Briquet - sebfz1
 *
 */
public class KendoAllResourceReference extends JQueryUrlResourceReference
{
	private static final long serialVersionUID = 1L;
	private static final String KENDO_CDN_URL = "https://kendo.cdn.telerik.com/2025.3.1002/js/kendo.all.min.js";
	
	private static final KendoAllResourceReference INSTANCE = new KendoAllResourceReference();

	/**
	 * Private constructor
	 */
	private KendoAllResourceReference()
	{
		super(KENDO_CDN_URL);
	}

	/**
	 * Gets the instance of the resource reference
	 *
	 * @return the single instance of the resource reference
	 */
	public static JQueryUrlResourceReference get()
	{
		return INSTANCE;
	}
}
