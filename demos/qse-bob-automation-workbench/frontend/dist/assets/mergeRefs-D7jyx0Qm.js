/*
 ################## Copyright IBM Corp. 2026, All Rights Reserved.
 # SPDX-License-Identifier: Apache-2.0#################
*/
var e=(...e)=>t=>{e.forEach(e=>{e&&(typeof e==`function`?e(t):typeof e==`object`&&`current`in e&&(e.current=t))})};export{e as t};