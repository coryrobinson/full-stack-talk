namespace FullStackTalk.Models;

public record Vehicle
{
    public int Id { get; init; }
    public required string Type { get; init; }
    public required string Make { get; init; }
    public required string Model { get; init; }
    public required string Color { get; init; }
    public required string LicensePlate { get; init; }
}
