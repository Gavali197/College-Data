using Microsoft.AspNetCore.Mvc;
using P2ext.Models;

namespace P2ext.Controllers
{
    public class AccountController : Controller
    {
        private readonly P1extContext _context;

        public AccountController(P1extContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]

        public IActionResult Register(User user)
        {
            if (ModelState.IsValid)
            {
                _context.Users.Add(user);
                _context.SaveChanges();

                return RedirectToAction("Login");
            }

            return View(user);
        }
    }
}
