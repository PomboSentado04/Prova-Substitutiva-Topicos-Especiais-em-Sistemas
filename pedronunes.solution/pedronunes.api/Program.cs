using pedronunes.api.Models;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy",
        policy =>
        {
            policy
                .AllowAnyOrigin()
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});

var app = builder.Build();

//POST – api/pressao/cadastrar
app.MapPost("/api/pressao/cadastrar", ([FromBody] Pressao pressao, [FromServices] AppDataContext ctx) =>
{
    if (ctx.Pressoes.FirstOrDefault(x => x.NomePaciente == pressao.NomePaciente) is null)
    {
        if(pressao.PressaoMaxima < 120 && pressao.PressaoMinima < 80)
            pressao.Classificacao = "Normal";
        else if(pressao.PressaoMaxima >= 120 && pressao.PressaoMaxima <= 129 && pressao.PressaoMinima < 80)
            pressao.Classificacao = "Elevada";
        else if(pressao.PressaoMaxima >= 130 && pressao.PressaoMaxima <= 139 && pressao.PressaoMinima >= 80 && pressao.PressaoMinima <= 89)
            pressao.Classificacao = "Hipertensão Estágio 1";
        else if(pressao.PressaoMaxima >= 140 && pressao.PressaoMinima >= 90)
            pressao.Classificacao = "Hipertensão Estágio 2";
        else
            pressao.Classificacao = "Indefinido";

        ctx.Pressoes.Add(pressao);
        ctx.SaveChanges();
        return Results.Created("", pressao);
    }
    return Results.BadRequest("Esse paciente já está cadastrado!");
});

//GET – api/pressao/listar
app.MapGet("/api/pressao/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Pressoes.Any())
    {
        return Results.Ok(ctx.Pressoes.ToList());
    }
    return Results.NotFound("Lista de registros de pressão vazia!");
});

//GET – api/pressao/{id}
app.MapGet("/api/pressao/{id}", ([FromRoute] int id, [FromServices] AppDataContext ctx) =>
{
    Pressao? pressao = ctx.Pressoes.FirstOrDefault(x => x.Id == id);

    if (pressao is not null)
    {
        return Results.Ok(pressao);
    }
    return Results.NotFound("Registro de pressão não encontrado!");
});

//GET – api/pressao/listarporclassificacao/{classificacao}
app.MapGet("/api/pressao/listarporclassificacao/{classificacao}", ([FromRoute] string classificacao, [FromServices] AppDataContext ctx) =>
{
    if (ctx.Pressoes.FirstOrDefault(x => x.Classificacao == classificacao) is not null)
    {
        return Results.Ok(ctx.Pressoes.Where(x => x.Classificacao == classificacao).ToList());
    }
    return Results.NotFound("Registros de pressão não encontrados!");
});

//PUT – api/pressao/alterar/{id}
app.MapPut("/api/pressao/alterar/{id}", ([FromRoute] int id, [FromBody] Pressao pressaoAtualizada, [FromServices] AppDataContext ctx) =>
{
    Pressao? pressao = ctx.Pressoes.FirstOrDefault(x => x.Id == id);

    if (pressao is not null)
    {
        pressao.PressaoMaxima = pressaoAtualizada.PressaoMaxima;
        pressao.PressaoMinima = pressaoAtualizada.PressaoMinima;

        if(pressaoAtualizada.PressaoMaxima < 120 && pressaoAtualizada.PressaoMinima < 80)
            pressao.Classificacao = "Normal";
        else if(pressaoAtualizada.PressaoMaxima >= 120 && pressaoAtualizada.PressaoMaxima <= 129 && pressaoAtualizada.PressaoMinima < 80)
            pressao.Classificacao = "Elevada";
        else if(pressaoAtualizada.PressaoMaxima >= 130 && pressaoAtualizada.PressaoMaxima <= 139 && pressaoAtualizada.PressaoMinima >= 80 && pressaoAtualizada.PressaoMinima <= 89)
            pressao.Classificacao = "Hipertensão Estágio 1";
        else if(pressaoAtualizada.PressaoMaxima >= 140 && pressaoAtualizada.PressaoMinima >= 90)
            pressao.Classificacao = "Hipertensão Estágio 2";
        else
            pressao.Classificacao = "Indefinido";

        ctx.SaveChanges();
        return Results.Ok(pressao);
    }
    return Results.NotFound("Registro de pressão não encontrado!");
});

app.UseCors("ReactPolicy");
app.Run();
