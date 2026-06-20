using CQRSPattern.Domain.Models;
using MediatR;

namespace CQRSPattern.Application.Features.Products.Queries
{
    public class GetProductsQuery : IRequest<List<Product>>
    {
    }
}
