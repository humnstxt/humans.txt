// Go (net/http): serves /humans.txt. "Last update" is the date the server started (your last deploy).
package main

import (
	"fmt"
	"net/http"
	"strings"
	"time"
)

type person struct{ Role, Name, Website, From string }

var team = []person{
	{"Developer", "Alex Doe", "https://alex.example", "Lisbon, Portugal"},
	{"Designer", "Sam Rivera", "https://sam.example", "Mexico City, Mexico"},
}

var lastUpdate = time.Now().UTC().Format("2006/01/02")

func humansTxt(w http.ResponseWriter, r *http.Request) {
	var b strings.Builder
	b.WriteString("/* TEAM */\n\n")
	for _, p := range team {
		fmt.Fprintf(&b, "\t%s: %s\n\tWebsite: %s\n\tFrom: %s\n\n", p.Role, p.Name, p.Website, p.From)
	}
	fmt.Fprintf(&b, "/* SITE */\n\n\tLast update: %s\n\tLanguage: English\n\tComponents: Go\n", lastUpdate)

	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	w.Write([]byte(b.String()))
}

func main() {
	http.HandleFunc("/humans.txt", humansTxt)
	http.ListenAndServe(":8080", nil)
}
