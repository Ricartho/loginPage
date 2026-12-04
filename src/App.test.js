import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom'; 

import App from './App';
import { use } from 'react';



describe('Login Page', ()=>{

  //test1 - UI components

  test('test UI components', () => {

    render(<App/>);
     
    const pageTitle = screen.getByRole('heading', { level: 5, name: /Log In/i });
    const emailInput = screen.getByLabelText(/Email or Username:/i);
    const password = screen.getByLabelText(/Password:/i);
    const submitButton = screen.getByRole('button', {name: /Log In/i});

    expect(pageTitle).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(password).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
  }); 

});

