import {Component, OnInit} from '@angular/core';
import {ProduitsService} from "../../services/produits.service";
import {PageEvent} from "@angular/material/paginator";

@Component({
  selector: 'app-produits',
  templateUrl: './produits.component.html',
  styleUrls: ['./produits.component.css']
})
export class ProduitsComponent implements  OnInit{
  constructor(private productService:ProduitsService) {
  }
  message:string='';
  produits:any=[];
  filtredproduit:any=[];
  getProducts(){
    this.productService.getAllProduits().subscribe({
      next:(response)=>{
        this.message="success";
        this.produits=this.filtredproduit=response;
        this.paginatedProducts()
      }
    })

  }
ngOnInit() {
    this.getProducts()
}
paginatedProduit:any=[];
  pageSize=3;
  currentPage=0;
  handlePageEvent(event: PageEvent){
    this.pageSize=event.pageSize;
    this.currentPage=event.pageIndex
    this.paginatedProducts()
  }
  paginatedProducts(){
    const startIndex= this.currentPage*this.pageSize;
    const endIndex= startIndex + this.pageSize
    this.paginatedProduit=this.filtredproduit.slice(startIndex,endIndex);
  }
selecteetat: string= 'ALL';
  filtredproducts(){
    if(this.selecteetat!==undefined && this.selecteetat!=null && this.selecteetat!="ALL"){
      const selectdEtatNumber= Number(this.selecteetat);
      this.filtredproduit=this.produits.filter((produit:any)=>produit.etat===selectdEtatNumber);
    }else{
      this.getProducts();

    }
    this.paginatedProducts();
  }
}
