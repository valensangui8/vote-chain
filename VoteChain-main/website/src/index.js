import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "assets/styles/tailwind.css";

// views without layouts

import Index from "views/Index.js";
import Vote from "views/voting/Vote.js";
import Organizer from "views/voting/Organizer.js"
import HowItWorks from "views/HowItWorks";
import AboutUs from "views/AboutUs";
import Prices from "views/Prices";
import	UserDash from "views/user/Dashboard.js";
import ContractDeploy from "views/voting/ContractDeploy.js";
import Login from "views/auth/Login";
import ActiveElections from "views/ActiveElections.js";
import userElections from "views/voting/userElections.js";
import publicElections from "views/publicElections.js";
import PricesLogged from "views/PricesLogged.js"


ReactDOM.render(
  <BrowserRouter>
    <Switch>
      {/* add routes with layouts */}
      <Route path="/login" component={Login} />

      
      <Route path="/user/dashboard" component={UserDash} /> {/* protected */}

      {/* add routes without layouts */}
      <Route path="/publicElections" exact component={publicElections} />
      <Route path="/userElections" exact component={userElections} /> {/* protected */}
      <Route path="/vote" exact component={Vote} /> {/* protected */}
      <Route path="/ActiveElections" exact component={ActiveElections} /> {/* protected */}
      <Route path="/organizer" component={Organizer} />
      <Route path="/contract-deploy" exact component={ContractDeploy} /> {/* protected */}
      <Route path="/how-it-works" exact component={HowItWorks} />
      <Route path="/about-us" exact component={AboutUs} />
      <Route path="/prices" exact component={Prices} />
      <Route path="/pricesLogged" exact component={PricesLogged} />
      <Route path="/" exact component={Index} />
      {/* add redirect for first page */}
      <Redirect from="*" to="/" />
    </Switch>
  </BrowserRouter>,
  document.getElementById("root")
);
