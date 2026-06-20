using FullStackTalk.Models;
using Microsoft.EntityFrameworkCore;

namespace FullStackTalk.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Vehicle> Vehicles { get; set; }
}
