import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import Dashboard from '../Dashboard.jsx';
import LoginPage from '../LoginPage.jsx';

const Routes = () => (
  <Router>
    <Switch>
      <Route path="/login" component={LoginPage} />
      <ProtectedRoute path="/dashboard" component={Dashboard} />
    </Switch>
  </Router>
);

export default Routes;
