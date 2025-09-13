// ... dentro do grid de cards, após o card de Gerenciar Usuários ...
{(isAdmin || isDev) && (
  <Link to="/user-create" className="transform hover:-translate-y-1 transition-transform duration-300">
    <Card className="h-full hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-semibold">Cadastrar Usuário</CardTitle>
        <UserPlus className="h-5 w-5 text-green-600" />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Cadastrar novo usuário no sistema
        </p>
      </CardContent>
    </Card>
  </Link>
)}