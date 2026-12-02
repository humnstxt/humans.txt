// ASP.NET Core (minimal API): serves /humans.txt.
// Or put a static file at wwwroot/humans.txt and call app.UseStaticFiles().
using System.Text;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var team = new[]
{
    (Role: "Developer", Name: "Alex Doe", Website: "https://alex.example", From: "Lisbon, Portugal"),
    (Role: "Designer", Name: "Sam Rivera", Website: "https://sam.example", From: "Mexico City, Mexico"),
};
var lastUpdate = DateTime.UtcNow.ToString("yyyy'/'MM'/'dd"); // the date the app started (your last deploy)

app.MapGet("/humans.txt", () =>
{
    var b = new StringBuilder("/* TEAM */\n\n");
    foreach (var p in team)
        b.Append($"\t{p.Role}: {p.Name}\n\tWebsite: {p.Website}\n\tFrom: {p.From}\n\n");
    b.Append($"/* SITE */\n\n\tLast update: {lastUpdate}\n\tLanguage: English\n\tComponents: ASP.NET Core\n");
    return Results.Text(b.ToString(), "text/plain; charset=utf-8");
});

app.Run();
