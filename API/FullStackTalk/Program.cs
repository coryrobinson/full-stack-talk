using FullStackTalk.Data;
using FullStackTalk.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyHeader()
               .AllowAnyMethod();
    });
});
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.UseCors();
app.UseHttpsRedirection();

app.MapGet("/vehicles", async (AppDbContext db) => await db.Vehicles.ToListAsync());

app.MapGet("/vehicles/{id}", async (int id, AppDbContext db) =>
    await db.Vehicles.FindAsync(id) is Vehicle vehicle ? Results.Ok(vehicle) : Results.NotFound());

app.MapPost("/vehicles", async (Vehicle vehicle, AppDbContext db) =>
{
    db.Vehicles.Add(vehicle);
    await db.SaveChangesAsync();
    return Results.Created($"/vehicles/{vehicle.Id}", vehicle);
});

app.MapPut("/vehicles/{id}", async (int id, Vehicle inputVehicle, AppDbContext db) =>
{
    var vehicle = await db.Vehicles.FindAsync(id);
    if (vehicle is null) return Results.NotFound();
    vehicle.Type = inputVehicle.Type;
    vehicle.Make = inputVehicle.Make;
    vehicle.Model = inputVehicle.Model;
    vehicle.Color = inputVehicle.Color;
    vehicle.LicensePlate = inputVehicle.LicensePlate;
    vehicle.OwnerName = inputVehicle.OwnerName;
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.MapDelete("/vehicles/{id}", async (int id, AppDbContext db) =>
{
    if (await db.Vehicles.FindAsync(id) is Vehicle vehicle)
    {
        db.Vehicles.Remove(vehicle);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }
    return Results.NotFound();
});

app.Run();
