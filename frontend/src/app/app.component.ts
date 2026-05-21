import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Customer } from './customer.model';
import { CustomerService } from './customer.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  customers: Customer[] = [];
  editingId: number | null = null;
  isLoading = false;
  message = '';
  errorMessage = '';

  customerForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    address: ['']
  });

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService
  ) {
  }

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.isLoading = true;
    this.customerService.getCustomers().subscribe({
      next: (customers) => {
        this.customers = customers;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load customers. Please check backend is running.';
        this.isLoading = false;
      }
    });
  }

  saveCustomer(): void {
    this.message = '';
    this.errorMessage = '';

    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }

    const customer = this.customerForm.getRawValue() as Customer;

    if (this.editingId) {
      this.customerService.updateCustomer(this.editingId, customer).subscribe({
        next: () => {
          this.message = 'Customer updated successfully.';
          this.resetForm();
          this.loadCustomers();
        },
        error: () => {
          this.errorMessage = 'Unable to update customer.';
        }
      });
      return;
    }

    this.customerService.createCustomer(customer).subscribe({
      next: () => {
        this.message = 'Customer added successfully.';
        this.resetForm();
        this.loadCustomers();
      },
      error: () => {
        this.errorMessage = 'Unable to add customer. Email must be valid and unique.';
      }
    });
  }

  editCustomer(customer: Customer): void {
    if (!customer.id) {
      return;
    }

    this.editingId = customer.id;
    this.message = '';
    this.errorMessage = '';
    this.customerForm.patchValue({
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phone: customer.phone || '',
      address: customer.address || ''
    });
  }

  deleteCustomer(customer: Customer): void {
    if (!customer.id || !confirm('Delete this customer?')) {
      return;
    }

    this.customerService.deleteCustomer(customer.id).subscribe({
      next: () => {
        this.message = 'Customer deleted successfully.';
        this.loadCustomers();
      },
      error: () => {
        this.errorMessage = 'Unable to delete customer.';
      }
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.customerForm.reset({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: ''
    });
  }

  hasError(field: string): boolean {
    const control = this.customerForm.get(field);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
