namespace pedronunes.api.Models;

public class Pressao
{
    public int Id { get; set; }
    public string? NomePaciente { get; set; }
    public int PressaoMaxima { get; set; }
    public int PressaoMinima { get; set; }
    public string? Classificacao { get; set; }
    public DateTime DataRegistro { get; set; } = DateTime.Now;
}
