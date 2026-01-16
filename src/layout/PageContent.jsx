import React from 'react'

import { Switch, Route } from 'react-router-dom';
import Header from '../layout/Header';
import Home from '../pages/Home';

// PageContent içerisinde sadece layout ve routing işlemleri yapılacak

function PageContent() {
  return (
    <div className='min-w-full min-h-full px-8'>
      {
        // Buraya Header eklenecek
      }
      <Header />
      {
        //children ı main içerisine alıp switch ile routing işlemleri yapılacak
      }
      <main>
          <Switch>
              <Route path='/' exact component={Home} />
             
          </Switch>
      </main>
      {
        // Buraya Footer eklenecek
      }
    </div>
  )
}

export default PageContent
