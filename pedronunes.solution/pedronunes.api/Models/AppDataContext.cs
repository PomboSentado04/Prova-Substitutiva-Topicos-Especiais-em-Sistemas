using Microsoft.EntityFrameworkCore;

namespace pedronunes.api.Models;

public class AppDataContext : DbContext
{
    public DbSet<Pressao> Pressoes { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlite("Data Source=pedronunes.db");
    }
}