package main

import (
	"encoding/json"
	"net/http"
)

type MessageResponse struct {
	Message string `json:"message"`
}

type FruitsResponse struct {
	Fruits []string `json:"fruits"`
}

func messageHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(MessageResponse{Message: "Hello from Go!"})
}

func fruitsHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Content-Type", "application/json")

	fruits := []string{"apple", "banana", "cherry", "mango", "orange"}
	json.NewEncoder(w).Encode(FruitsResponse{Fruits: fruits})
}

func main() {
	http.HandleFunc("/api/message", messageHandler)
	http.HandleFunc("/api/fruits", fruitsHandler)
	http.ListenAndServe(":8080", nil)
}
